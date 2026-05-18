import { Router, type IRouter } from 'express';
import { getAuth } from '@clerk/express';
import { getUncachableStripeClient, getStripePublishableKey } from '../stripeClient';

const router: IRouter = Router();

function requireAuth(req: any, res: any, next: any) {
  const auth = getAuth(req);
  if (!auth?.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  req.authUserId = auth.userId;
  next();
}

router.get('/config', async (_req, res) => {
  try {
    const publishableKey = await getStripePublishableKey();
    res.json({ publishableKey });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/products-with-prices', async (_req, res) => {
  try {
    const stripe = await getUncachableStripeClient();
    const products = await stripe.products.list({ active: true, expand: ['data.default_price'] });
    const pricesResp = await stripe.prices.list({ active: true, limit: 100 });

    const pricesByProduct: Record<string, any[]> = {};
    for (const price of pricesResp.data) {
      const productId = typeof price.product === 'string' ? price.product : price.product?.id;
      if (!productId) continue;
      if (!pricesByProduct[productId]) pricesByProduct[productId] = [];
      pricesByProduct[productId].push({
        id: price.id,
        unit_amount: price.unit_amount,
        currency: price.currency,
        type: price.type,
        recurring: price.recurring,
        metadata: price.metadata,
      });
    }

    const data = products.data.map(p => ({
      id: p.id,
      name: p.name,
      description: p.description,
      active: p.active,
      metadata: p.metadata,
      prices: (pricesByProduct[p.id] || []).sort(
        (a, b) => (a.unit_amount || 0) - (b.unit_amount || 0)
      ),
    }));

    res.json({ data });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/checkout', requireAuth, async (req, res) => {
  try {
    const { priceId, email } = req.body;
    if (!priceId) {
      res.status(400).json({ error: 'priceId is required' });
      return;
    }

    const stripe = await getUncachableStripeClient();
    const price = await stripe.prices.retrieve(priceId);

    if (!price.active) {
      res.status(400).json({ error: 'Price is not active' });
      return;
    }

    const auth = getAuth(req);
    const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
    const isSubscription = price.type === 'recurring';

    // Find or create a Stripe customer for this email so the checkout session is
    // bound to a specific customer ID — this prevents Stripe Link from overriding
    // the email with a previously saved browser session from a different account.
    let customerId: string | undefined;
    if (email) {
      const existing = await stripe.customers.list({ email, limit: 1 });
      if (existing.data.length > 0) {
        customerId = existing.data[0].id;
      } else {
        const created = await stripe.customers.create({ email });
        customerId = created.id;
      }
    }

    const sessionParams: any = {
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/`,
    };

    if (customerId) {
      sessionParams.customer = customerId;
    } else if (email) {
      // Fallback: pre-fill email if customer creation failed
      sessionParams.customer_email = email;
    }

    if (auth?.userId) {
      const metadata = { clerk_user_id: auth.userId };
      if (isSubscription) {
        sessionParams.subscription_data = { metadata };
      } else {
        sessionParams.payment_intent_data = { metadata };
      }
    }

    const session = await stripe.checkout.sessions.create(sessionParams);
    res.json({ url: session.url });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/me/subscription', requireAuth, async (req, res) => {
  try {
    const { email } = req.query;
    const stripe = await getUncachableStripeClient();

    // Prevent HTTP caching so dashboard always reflects current purchase state
    res.setHeader('Cache-Control', 'no-store');

    if (!email || typeof email !== 'string') {
      res.json({ subscription: null, customerId: null });
      return;
    }

    // Look up customer by email (always sent from Clerk during checkout)
    const customers = await stripe.customers.list({ email, limit: 5 });
    const customer = customers.data[0] ?? null;

    if (!customer) {
      // Fallback: search recent checkout sessions — match by customer_email OR by
      // clerk_user_id in the payment_intent metadata (handles cross-account purchases)
      const clerkUserId = req.authUserId as string | undefined;
      const allSessions = await stripe.checkout.sessions.list({
        limit: 50,
        expand: ['data.payment_intent'],
      });

      const matchingSession = allSessions.data.find((s) => {
        if (s.status !== 'complete' || s.mode !== 'payment') return false;
        if (s.customer_email === email) return true;
        // Check clerk_user_id stamped on payment intent metadata
        if (clerkUserId) {
          const pi = s.payment_intent as any;
          if (pi?.metadata?.clerk_user_id === clerkUserId) return true;
        }
        return false;
      }) ?? null;

      if (matchingSession) {
        const fullSession = await stripe.checkout.sessions.retrieve(matchingSession.id, {
          expand: ['line_items.data.price'],
        });
        const price = fullSession.line_items?.data[0]?.price;
        let tierName = 'Lifetime Access';
        if (price) {
          const productId = typeof price.product === 'string' ? price.product : (price.product as any)?.id;
          if (productId) {
            const product = await stripe.products.retrieve(productId);
            tierName = product.name ?? 'Lifetime Access';
          }
        }
        res.json({
          subscription: {
            id: matchingSession.id,
            status: 'active',
            tierName,
            currentPeriodEnd: null,
            isLifetime: true,
          },
          customerId: null,
        });
        return;
      }

      res.json({ subscription: null, customerId: null });
      return;
    }

    // --- Check for active recurring subscription ---
    // Expand max 4 levels: data.items.data.price (product fetched separately)
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      status: 'active',
      limit: 5,
      expand: ['data.items.data.price'],
    });

    const activeSub = subscriptions.data[0] ?? null;
    if (activeSub) {
      const price = activeSub.items.data[0]?.price;
      let tierName: string | null = null;
      if (price) {
        const productId = typeof price.product === 'string' ? price.product : (price.product as any)?.id;
        if (productId) {
          const product = await stripe.products.retrieve(productId);
          tierName = product.name ?? null;
        }
      }
      res.json({
        subscription: {
          id: activeSub.id,
          status: activeSub.status,
          tierName,
          currentPeriodEnd: (activeSub as any).current_period_end,
          isLifetime: false,
        },
        customerId: customer.id,
      });
      return;
    }

    // --- Check for completed one-time (lifetime) checkout session ---
    // Expand max 4 levels: data.line_items.data.price (product fetched separately)
    const sessions = await stripe.checkout.sessions.list({
      customer: customer.id,
      limit: 10,
      expand: ['data.line_items.data.price'],
    });

    const lifetimeSession = sessions.data.find(
      (s) => s.status === 'complete' && s.mode === 'payment'
    ) ?? null;

    if (lifetimeSession) {
      const price = lifetimeSession.line_items?.data[0]?.price;
      let tierName = 'Lifetime Access';
      if (price) {
        const productId = typeof price.product === 'string' ? price.product : (price.product as any)?.id;
        if (productId) {
          const product = await stripe.products.retrieve(productId);
          tierName = product.name ?? 'Lifetime Access';
        }
      }
      res.json({
        subscription: {
          id: lifetimeSession.id,
          status: 'active',
          tierName,
          currentPeriodEnd: null,
          isLifetime: true,
        },
        customerId: customer.id,
      });
      return;
    }

    res.json({ subscription: null, customerId: customer.id });
  } catch (err: any) {
    req.log.error({ err }, 'subscription lookup failed');
    res.status(500).json({ error: err.message });
  }
});

router.post('/me/billing-portal', requireAuth, async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      res.status(400).json({ error: 'email is required' });
      return;
    }

    const stripe = await getUncachableStripeClient();
    const customers = await stripe.customers.list({ email, limit: 5 });

    if (!customers.data.length) {
      res.status(404).json({ error: 'No billing account found for this email' });
      return;
    }

    const baseUrl = `https://${process.env.REPLIT_DOMAINS?.split(',')[0]}`;
    const session = await stripe.billingPortal.sessions.create({
      customer: customers.data[0].id,
      return_url: `${baseUrl}/dashboard`,
    });

    res.json({ url: session.url });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
