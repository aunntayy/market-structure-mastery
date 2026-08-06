import { logger } from './lib/logger';
import { getStripeSync } from './stripeClient';
import { getUncachableStripeClient } from './stripeClient';
import { sendPurchaseConfirmation } from './emailService';

export class WebhookHandlers {
  static async processWebhook(payload: Buffer, signature: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        'STRIPE WEBHOOK ERROR: Payload must be a Buffer. ' +
        'This usually means express.json() ran before the webhook handler. ' +
        'FIX: Register the webhook route BEFORE app.use(express.json()).'
      );
    }

    const sync = await getStripeSync();

    // Parse the event before handing off to sync so we can act on it
    let event: any;
    try {
      const raw = JSON.parse(payload.toString());
      event = raw;
    } catch {
      // If parse fails, still let sync handle it (it will throw)
    }

    await sync.processWebhook(payload, signature);

    // Send confirmation email after successful checkout
    if (event?.type === 'checkout.session.completed') {
      await WebhookHandlers.handleCheckoutCompleted(event.data.object);
    }
  }

  private static async handleCheckoutCompleted(session: any): Promise<void> {
    try {
      const customerEmail = session.customer_details?.email || session.customer_email;
      const customerName = session.customer_details?.name;

      if (!customerEmail) {
        logger.warn({ sessionId: session.id }, 'No customer email found in checkout session — skipping confirmation email');
        return;
      }

      const stripe = await getUncachableStripeClient();
      if (!stripe) {
        logger.warn({ sessionId: session.id }, 'Stripe client unavailable — skipping confirmation email');
        return;
      }

      // Determine plan details from the line items
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
        expand: ['data.price.product'],
      });

      const item = lineItems.data[0];
      if (!item) {
        logger.warn({ sessionId: session.id }, 'No line items found in checkout session');
        return;
      }

      const product = item.price?.product;
      const planName = (product && typeof product !== 'string') ? (product as any).name : 'Institutional Edge';
      const planType: 'subscription' | 'one_time' = session.mode === 'subscription' ? 'subscription' : 'one_time';
      const amount = item.amount_total ?? session.amount_total ?? 0;
      const currency = session.currency ?? 'usd';

      await sendPurchaseConfirmation({
        toEmail: customerEmail,
        customerName: customerName ?? undefined,
        planName,
        planType,
        amount,
        currency,
      });
    } catch (err: any) {
      logger.error({ err, sessionId: session.id }, 'Error in handleCheckoutCompleted');
    }
  }
}
