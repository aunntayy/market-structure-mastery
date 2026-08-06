    # Institutional Edge Trading — Project Progress

## What Was Built

A trading education website for "Institutional Edge Trading" with Stripe payments and a waitlist-first experience. Single product, one-time purchase.

---

## Product

**Institutional Edge Program** — $2,222 one-time payment, lifetime access.

8-module curriculum covering:
1. Market Foundations
2. Market Structure (SMC Core)
3. Volume Profile
4. SMC + Volume Profile Combined
5. Execution Models
6. Risk Management
7. Psychology & Discipline
8. Live Market Breakdowns

---

## Pages Built

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Landing page with hero, curriculum overview, program offer, FAQ, footer |
| Plans | `/plans` | Enrollment page — shows the single $2,222 product pulled from Stripe |
| Dashboard | `/dashboard` | Member area with subscription status, course modules, account settings |
| Checkout Success | `/checkout/success` | Post-payment confirmation, links to dashboard |
| Join Waitlist | `/#waitlist` | Waitlist submission |
| Story | `/story` | Founder backstory page |
| Testimonials | `/testimonials` | Student testimonials page |
| Terms | `/terms` | Terms of service |
| Disclaimer | `/disclaimer` | Risk disclosure |

---

## Stripe Setup

- **Product:** `prod_UWzekF8PgFFTlC` — "Institutional Edge Program"
- **Price:** `price_1TXvfXAaBvt2bvdDGkcEmiN1` — $2,222.00 one-time
- Old 3-tier products (Foundation Access, Institutional Edge Core, Elite Trader Mentorship) archived
- All old subscriptions cancelled and refunded

---

## Authentication

Waitlist-first experience. Users can join the waitlist and browse the program without account registration.

---

## Membership / Subscription Tracking

No custom database tables — membership is determined entirely by Stripe lookups at request time.

**Lookup order in `/api/me/subscription`:**
1. Find Stripe customer by email → check active subscriptions → check completed checkout sessions
2. If no customer found: scan recent checkout sessions for a match by `customer_email`
3. If still not found: scan sessions and match by customer email.

**Checkout flow:**
- Server finds or creates a Stripe customer for the user's email before creating the session
- Session is bound to `customer: id` (not just `customer_email`) to prevent Stripe Link from overriding the email with a saved browser session from a different account

**Why customer ID binding matters:** Stripe Link is a browser-level feature that remembers payment credentials. If a user previously paid with a different email on the same device, Link would auto-fill that email and override the pre-fill. Binding to a customer ID eliminates this.

---

## Key Files

| File | Purpose |
|------|---------|
| `artifacts/api-server/src/routes/stripe.ts` | All Stripe API routes: config, checkout, subscription lookup, billing portal |
| `artifacts/api-server/src/webhookHandlers.ts` | Handles `checkout.session.completed`, sends confirmation email via Resend |
| `artifacts/institutional-edge/src/pages/dashboard.tsx` | Member dashboard with subscription display and course modules |
| `artifacts/institutional-edge/src/pages/plans.tsx` | Enrollment/pricing page |
| `artifacts/institutional-edge/src/pages/home.tsx` | Main landing page |
| `artifacts/institutional-edge/src/hooks/use-checkout.ts` | `useProducts`, `useProductPrices`, `useCheckout` hooks |
| `lib/db/src/schema/index.ts` | Empty — no custom tables |

---

## Integrations

- **Stripe** — Replit-managed connector (TEST MODE). Products/prices live in Stripe.
- **Resend** — Confirmation email on purchase. Sends from `onboarding@resend.dev`.

---

## Decisions & Gotchas

- **No DB for memberships** — Stripe is the source of truth. Works fine for a single-product site at low volume.
- **Email-based lookup has an edge case** — if a user pays with one email and signs up with another, email matching still provides the best fallback.
- **Dashboard subscription query** — `staleTime: 0` + `Cache-Control: no-store` on the endpoint to prevent stale 304 responses hiding a fresh purchase.
- **Account Settings button** — removed in favor of the waitlist-first experience.
- **Checkout success page** — button goes to `/dashboard` (not home) so users immediately see their active membership.

---

## Stripe Test Data (Owner Account)

- Owner contact: `chanphonevisathip@gmail.com`
- Stripe customer: `cus_UXeHpontsu8mQH`
- Valid purchase: `cs_test_a11OKRbLM85rwPqmZRo4XOM1MTyMxJXUeBvsX4IJj5YEW7pH1Icuk6IeSF`
- Duplicate May 17 charge: refunded (`re_3TXvk2AaBvt2bvdD0WfUZZ5B`)
