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

    const sessionParams: any = {
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/`,
    };

    if (email) {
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
    const userId = (req as any).authUserId as string;
    const { email } = req.query;
    const stripe = await getUncachableStripeClient();

    // --- 1. Search active subscriptions by clerk_user_id metadata (most reliable) ---
    const subSearch = await stripe.subscriptions.search({
      query: `metadata["clerk_user_id"]:"${userId}" AND status:"active"`,
      expand: ['data.items.data.price.product'],
      limit: 1,
    });

    if (subSearch.data.length > 0) {
      const activeSub = subSearch.data[0];
      const product = activeSub.items.data[0]?.price?.product;
      const tierName = (product && typeof product !== 'string') ? (product as any).name ?? null : null;
      res.json({
        subscription: {
          id: activeSub.id,
          status: activeSub.status,
          tierName,
          currentPeriodEnd: (activeSub as any).current_period_end,
          isLifetime: false,
        },
        customerId: typeof activeSub.customer === 'string' ? activeSub.customer : activeSub.customer?.id ?? null,
      });
      return;
    }

    // --- 2. Check for completed one-time (lifetime) purchases by clerk_user_id ---
    const piSearch = await stripe.paymentIntents.search({
      query: `metadata["clerk_user_id"]:"${userId}" AND status:"succeeded"`,
      expand: ['data.latest_charge'],
      limit: 1,
    });

    if (piSearch.data.length > 0) {
      const pi = piSearch.data[0];
      // Fetch checkout session for this payment intent to get product name
      const sessions = await stripe.checkout.sessions.list({
        payment_intent: pi.id,
        expand: ['data.line_items.data.price.product'],
        limit: 1,
      });
      const session = sessions.data[0];
      const lineItem = session?.line_items?.data[0];
      const product = lineItem?.price?.product;
      const tierName = (product && typeof product !== 'string') ? (product as any).name ?? 'Lifetime Access' : 'Lifetime Access';
      res.json({
        subscription: {
          id: pi.id,
          status: 'active',
          tierName,
          currentPeriodEnd: null,
          isLifetime: true,
        },
        customerId: typeof pi.customer === 'string' ? pi.customer : (pi.customer as any)?.id ?? null,
      });
      return;
    }

    // --- 3. Fallback: email-based customer lookup ---
    if (email && typeof email === 'string') {
      const customers = await stripe.customers.list({ email, limit: 5 });
      if (customers.data.length > 0) {
        const customer = customers.data[0];
        const subscriptions = await stripe.subscriptions.list({
          customer: customer.id,
          status: 'active',
          limit: 5,
          expand: ['data.items.data.price.product'],
        });
        const activeSub = subscriptions.data[0] || null;
        let tierName: string | null = null;
        if (activeSub) {
          const product = activeSub.items.data[0]?.price?.product;
          if (product && typeof product !== 'string') tierName = (product as any).name ?? null;
        }
        res.json({
          subscription: activeSub
            ? { id: activeSub.id, status: activeSub.status, tierName, currentPeriodEnd: (activeSub as any).current_period_end, isLifetime: false }
            : null,
          customerId: customer.id,
        });
        return;
      }
    }

    res.json({ subscription: null, customerId: null });
  } catch (err: any) {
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
