# Institutional Edge Trading

A professional trading education website with 4 membership tiers and fully integrated Stripe payment processing. Built for traders who want to learn institutional-style market concepts.

---

## Purpose

Institutional Edge Trading bridges the gap between retail and institutional trading by offering structured, professional-grade educational content across 4 membership tiers — from beginner foundations to elite private mentorship.

---

## Features

### Website
- Dark navy/gold professional design with animated sections
- Sticky navigation with mobile-responsive menu
- Hero section with animated headline and CTAs
- Full curriculum breakdown section
- 4-tier pricing section with monthly/lifetime billing toggle
- About section, FAQ accordion, contact form, and footer
- Legal pages: Disclaimer, Terms of Service, Privacy Policy

### Membership Tiers
| Tier | Name | Price | Details |
|------|------|-------|---------|
| 1 | Foundation Access | $29/mo or $97 lifetime | Beginner foundations, market structure, Discord access |
| 2 | Institutional Edge Core | $79/mo or $297 lifetime | Full course, FVG models, execution frameworks |
| 3 | Elite Trader Mentorship | $249/mo | Live mentorship, trade reviews, psychology coaching |
| 4 | Institutional Circle | Application only | Private 1-on-1, custom trading plans, priority access |

### Dedicated Tier Pages
Each tier has its own full-page breakdown at:
- `/tier-foundation` — Foundation Access
- `/tier-core` — Institutional Edge Core
- `/tier-elite` — Elite Trader Mentorship
- `/tier-institutional` — Institutional Circle (application only)

### Stripe Payment Integration
- Connected via Replit's secure Stripe integration (no API keys in code)
- Products and prices seeded in Stripe Sandbox
- Real Stripe Checkout sessions created on button click
- Supports both subscription (monthly) and one-time (lifetime) payment modes
- Post-payment success page at `/checkout/success`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, TypeScript |
| Styling | Tailwind CSS, custom dark theme |
| Animations | Framer Motion |
| Icons | Lucide React |
| Routing | Wouter |
| Data Fetching | TanStack React Query |
| Backend | Express 5, Node.js 24 |
| Database | PostgreSQL + Drizzle ORM |
| Payments | Stripe (via Replit integration) |
| Monorepo | pnpm workspaces |

---

## Project Structure

```
artifacts/
  institutional-edge/    # React/Vite frontend
    src/
      pages/             # All page components
      hooks/             # use-checkout.ts (Stripe checkout hook)
      components/        # UI primitives (shadcn/ui)
  api-server/            # Express API backend
    src/
      routes/stripe.ts   # Products, prices, checkout endpoints
      stripeClient.ts    # Stripe auth via Replit connector
      webhookHandlers.ts # Stripe webhook processing
lib/
  db/                    # Shared PostgreSQL + Drizzle setup
scripts/
  src/
    seed-products.ts     # Seeds Stripe products/prices
```

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/healthz` | Health check |
| GET | `/api/config` | Returns Stripe publishable key |
| GET | `/api/products-with-prices` | Lists all active Stripe products & prices |
| POST | `/api/checkout` | Creates a Stripe Checkout session |

---

## Environment & Secrets

All secrets are managed by Replit — no `.env` files needed:
- **Stripe** — connected via Replit Stripe integration (sandbox + production)
- **DATABASE_URL** — PostgreSQL connection string (Replit-provisioned)
- **SESSION_SECRET** — session signing secret

---

## Running Locally (via Replit Workflows)

```bash
# API server (port from $PORT env var)
pnpm --filter @workspace/api-server run dev

# Frontend (port from $PORT env var)
pnpm --filter @workspace/institutional-edge run dev

# Seed Stripe products (run once)
pnpm --filter @workspace/scripts run seed-products

# Push DB schema changes
pnpm --filter @workspace/db run push

# Full typecheck
pnpm run typecheck
```

---

## Notes

- This is currently connected to Stripe **Sandbox** (test mode). Use card `4242 4242 4242 4242` to test payments.
- Switch to Stripe **production** mode via the Replit Integrations panel when ready to go live.
- All educational content is for informational purposes only and does not constitute financial advice.
