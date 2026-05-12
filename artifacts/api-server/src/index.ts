import { logger } from "./lib/logger";
import app from "./app";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error("PORT environment variable is required but was not provided.");
}

const port = Number(rawPort);
if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

async function initStripe() {
  try {
    const databaseUrl = process.env.DATABASE_URL;
    if (!databaseUrl) {
      logger.warn("DATABASE_URL not set — skipping Stripe initialization");
      return;
    }

    const { runMigrations } = await import('stripe-replit-sync');
    logger.info("Running Stripe schema migrations...");
    await runMigrations({ databaseUrl, schema: 'stripe' } as any);
    logger.info("Stripe schema ready");

    const { getStripeSync } = await import('./stripeClient');
    const stripeSync = await getStripeSync();

    const domains = process.env.REPLIT_DOMAINS?.split(',');
    const webhookBaseUrl = `https://${domains?.[0]}`;
    await stripeSync.findOrCreateManagedWebhook(`${webhookBaseUrl}/api/stripe/webhook`);
    logger.info("Stripe webhook configured");

    stripeSync.syncBackfill()
      .then(() => logger.info("Stripe data backfill complete"))
      .catch((err: any) => logger.error({ err }, "Stripe backfill error"));
  } catch (err: any) {
    logger.error({ err }, "Failed to initialize Stripe — server will continue without payments");
  }
}

await initStripe();

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }
  logger.info({ port }, "Server listening");
});
