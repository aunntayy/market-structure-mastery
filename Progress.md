# Progress Tracker — Institutional Edge Trading

Last updated: May 11, 2026

---

## Status: Active Development

---

## Completed

### Phase 1 — Project Setup
- [x] Initialized pnpm monorepo workspace
- [x] Scaffolded React/Vite frontend at `artifacts/institutional-edge`
- [x] Scaffolded Express API server at `artifacts/api-server`
- [x] Configured shared PostgreSQL library at `lib/db` with Drizzle ORM
- [x] Configured Replit workflows for both services
- [x] Set up path-based proxy routing (`/` → frontend, `/api` → backend)

### Phase 2 — Frontend (Landing Page)
- [x] Dark navy/gold professional theme (HSL color tokens, Inter + Space Grotesk fonts)
- [x] Sticky navbar with smooth scroll and mobile hamburger menu (CSS transitions, no AnimatePresence)
- [x] Hero section with animated headline and dual CTAs
- [x] Curriculum section with 4-module breakdown
- [x] Pricing section with 4 tiers and monthly/lifetime billing toggle
- [x] About section
- [x] FAQ accordion (CSS max-height transition)
- [x] Contact form section
- [x] Footer with navigation links
- [x] Legal pages: `/disclaimer`, `/terms`, `/privacy`
- [x] 404 Not Found page

### Phase 3 — Dedicated Tier Pages
- [x] `/tier-foundation` — Foundation Access (Tier 1)
  - Full description, What's Included, Best For sections
  - Sticky CTA card with pricing
- [x] `/tier-core` — Institutional Edge Core (Tier 2)
  - Full description, What's Included, Best For sections
  - Featured gold styling, sticky CTA card
- [x] `/tier-elite` — Elite Trader Mentorship (Tier 3)
  - Full description, What's Included, Best For sections
  - Purple/violet accent, sticky CTA card with Stripe checkout
- [x] `/tier-institutional` — Institutional Circle (Tier 4)
  - Full description, What's Included, Application Criteria
  - Application-only flow, links to contact section

### Phase 4 — Stripe Payment Integration
- [x] Connected Stripe account via Replit secure integration (no .env file)
- [x] Installed `stripe@20.0.0` and `stripe-replit-sync@1.0.0`
- [x] Created `stripeClient.ts` using Replit connector auth (dev/prod environment detection)
- [x] Created webhook handler (`webhookHandlers.ts`) registered BEFORE `express.json()`
- [x] Stripe initialization on server start (`initStripe()`) with migration + webhook setup
- [x] `GET /api/products-with-prices` — queries Stripe API directly, returns product + price data
- [x] `GET /api/config` — returns Stripe publishable key to frontend
- [x] `POST /api/checkout` — creates real Stripe Checkout sessions (subscription + one-time modes)
- [x] Seeded 3 products in Stripe Sandbox:
  - Foundation Access: `price_1TVpNXAaBvt2bvdDYx0moNXL` (monthly), `price_1TVpNXAaBvt2bvdDcDPrkMXr` (lifetime)
  - Institutional Edge Core: `price_1TVpNXAaBvt2bvdDGLcXOvOC` (monthly), `price_1TVpNYAaBvt2bvdDigV1t7MS` (lifetime)
  - Elite Trader Mentorship: `price_1TVpNYAaBvt2bvdDNkYpHkbq` (monthly)
- [x] `use-checkout.ts` React hook — fetches products/prices, provides `checkout(priceId)` function
- [x] Tier pages wired to real Stripe Checkout (loading states, disabled states, error handling)
- [x] `/checkout/success` — post-payment confirmation page with next-steps guide
- [x] Home pricing section "Learn More" links added for all 4 tiers

---

## In Progress

- [ ] None currently

---

## Planned / Future Work

### Payment & Access
- [ ] Stripe webhook sync to database (stripe-replit-sync tables — migration issue to resolve)
- [ ] Member portal / dashboard after login
- [ ] Authentication (protect content behind membership check)
- [ ] Customer portal link for subscription management (cancel, upgrade, billing)

### Content
- [ ] Actual course content pages (video embeds, lesson structure)
- [ ] Discord invite automation after successful payment
- [ ] Email confirmation / welcome sequence (e.g., via Resend or SendGrid)

### Admin
- [ ] Admin dashboard to view members and revenue
- [ ] Stripe webhook event log

### Marketing & SEO
- [ ] SEO meta tags and Open Graph images
- [ ] Blog or educational articles section
- [ ] Referral/affiliate tracking

### Production Readiness
- [ ] Switch Stripe from Sandbox → Production mode
- [ ] Domain configuration
- [ ] Deploy via Replit publishing

---

## Known Issues / Notes

- `stripe-replit-sync` schema migration runs but `stripe.accounts` table is not persisting correctly — server falls back gracefully and checkout works fine via direct Stripe API calls. To investigate: may need to run `runMigrations` with explicit schema creation order.
- The Tier 4 (Institutional Circle) has no Stripe checkout — by design, it's application-only. The "Apply" button links to the contact section on the home page.
- Stripe is in **test/sandbox mode**. Use card `4242 4242 4242 4242` with any future date and CVV to test payments end-to-end.

---

## Stripe Product IDs (Sandbox)

| Product | Stripe ID |
|---------|-----------|
| Foundation Access | `prod_UUp1Ag2y4tWN9s` |
| Institutional Edge Core | `prod_UUp1NcRmVdcemg` |
| Elite Trader Mentorship | `prod_UUp1CFMoE0Pd4F` |
