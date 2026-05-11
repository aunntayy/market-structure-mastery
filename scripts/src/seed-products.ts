import { getUncachableStripeClient } from './stripeClient';

const products = [
  {
    name: 'Foundation Access',
    description: 'Beginner tier with market structure foundations, basic liquidity concepts, and Discord community access.',
    prices: [
      { amount: 2900, type: 'recurring' as const, interval: 'month' as const, metadata: { billing: 'monthly' } },
      { amount: 9700, type: 'one_time' as const, metadata: { billing: 'lifetime' } },
    ],
    metadata: { tier: '1', badge: 'Starter' },
  },
  {
    name: 'Institutional Edge Core',
    description: 'Full course access with institutional trading concepts, FVG models, trade execution frameworks, and core Discord.',
    prices: [
      { amount: 7900, type: 'recurring' as const, interval: 'month' as const, metadata: { billing: 'monthly' } },
      { amount: 29700, type: 'one_time' as const, metadata: { billing: 'lifetime' } },
    ],
    metadata: { tier: '2', badge: 'Core', featured: 'true' },
  },
  {
    name: 'Elite Trader Mentorship',
    description: 'Live mentorship sessions, trade reviews, trader psychology coaching, and private mentorship channels.',
    prices: [
      { amount: 24900, type: 'recurring' as const, interval: 'month' as const, metadata: { billing: 'monthly' } },
    ],
    metadata: { tier: '3', badge: 'Mentorship' },
  },
];

async function seedProducts() {
  try {
    const stripe = await getUncachableStripeClient();
    console.log('Seeding Institutional Edge Trading products...\n');

    for (const product of products) {
      const existing = await stripe.products.search({
        query: `name:'${product.name}' AND active:'true'`,
      });

      if (existing.data.length > 0) {
        console.log(`✓ "${product.name}" already exists — skipping`);
        const prices = await stripe.prices.list({ product: existing.data[0].id, active: true });
        prices.data.forEach(p => {
          const billing = (p.metadata as any).billing || (p.recurring ? 'monthly' : 'one-time');
          console.log(`  Price (${billing}): ${p.id}`);
        });
        continue;
      }

      const stripeProduct = await stripe.products.create({
        name: product.name,
        description: product.description,
        metadata: product.metadata,
      });
      console.log(`✓ Created product: ${stripeProduct.name} (${stripeProduct.id})`);

      for (const price of product.prices) {
        const priceParams: any = {
          product: stripeProduct.id,
          unit_amount: price.amount,
          currency: 'usd',
          metadata: price.metadata,
        };
        if (price.type === 'recurring') {
          priceParams.recurring = { interval: price.interval };
        }
        const stripePrice = await stripe.prices.create(priceParams);
        const billing = price.type === 'recurring' ? `$${price.amount / 100}/mo` : `$${price.amount / 100} one-time`;
        console.log(`  Price (${billing}): ${stripePrice.id}`);
      }
    }

    console.log('\n✓ Seeding complete. Webhooks will sync data to the database automatically.');
  } catch (err: any) {
    console.error('Error seeding products:', err.message);
    process.exit(1);
  }
}

seedProducts();
