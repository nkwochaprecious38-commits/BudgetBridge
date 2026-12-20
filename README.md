# BudgetBridge

Full-stack finance-planning SaaS: a public marketing site modelled on the structure and visual language of the reference site (datarails.com), plus a working authenticated application.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres + RLS, Storage) · Stripe Payment Links + signed webhook · Google Gemini · Recharts · Zod.

## 1. Setup

```bash
npm install
cp .env.example .env.local      # fill in values (see table below)
npm run dev                      # http://localhost:3000
npm run build && npm start       # production
```

### Database (required, one time)
Open **Supabase → SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
Every object is prefixed `bb_` so it cannot collide with other apps in the same project (your project already contains `profiles`, `budgets`, `subscriptions`, `notifications` from another app; this schema does not touch them). It creates tables, RLS policies, a profile-on-signup trigger, a per-plan budget limit trigger, explicit grants, and a private `bb-uploads` storage bucket.

Supabase Auth settings: add your site URL and `https://YOUR_DOMAIN/auth/callback` to **Authentication → URL Configuration → Redirect URLs**.

## 2. Environment variables

| Variable | Scope | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase client (anon key is designed to be public; RLS protects data) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_GROWTH` / `_SCALE` | public | Stripe Payment Links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Stripe webhook + AI metering (bypasses RLS). Never expose. |
| `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | **server only** | Verify Stripe webhook signatures |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | **server only** | AI assistant (default `gemini-2.5-flash`) |

`.env.local` is git-ignored. No secrets are committed.

## 3. Payments
Plans: Starter $47, Growth $57, Scale $97, each linked to the supplied Stripe test Payment Links. Links are opened with `client_reference_id=<user id>` so the payment can be attributed.
**A redirect never grants a plan.** Access changes only when `/api/stripe/webhook` receives a Stripe-**signed** `checkout.session.completed` event (amount 4700/5700/9700 cents → plan). To go live:
1. Stripe Dashboard → Developers → Webhooks → add `https://YOUR_DOMAIN/api/stripe/webhook`, events `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.deleted`. Copy the signing secret to `STRIPE_WEBHOOK_SECRET`.
2. On each Payment Link set the after-payment redirect to `https://YOUR_DOMAIN/app/billing?paid=1`.
3. Replace the `test_` links with live links.

## 4. Deploying to Hostinger (Node.js)
1. Hostinger hPanel → **Websites → Add website → Node.js Apps** (Business/Cloud plan or VPS). Connect this GitHub repo (or upload a zip).
2. Framework: Next.js · Node 20+ · Build command `npm install && npm run build` · Start command `npm start` (reads `PORT`).
3. Add every variable from section 2 in the app's **Environment variables** panel.
4. Point the domain at the app and enable SSL. Add the Stripe webhook (section 3) and Supabase redirect URLs (section 1).
*Shared/static-only Hostinger plans cannot run this app (it needs a Node server for API routes and middleware).*

## 5. What is in the box

**Public site (82 generated pages):** home (10 sections incl. interactive problem tabs, story carousel, foundation tabs, solution tabs, review wall, trust grid, "idea" lead form) · pricing (3 plans, comparison table, "what would you build first?") · platform (BridgeOS, AI suite, mobile) · integrations (searchable/filterable) · 6 product pages · 4 solution pages · 10 industry pages · customer stories (+8 detail) · blog (+9) · glossary · templates · podcast/research/events · company, careers, affiliates, contact · 3-step demo request · 8 legal pages · mega-menu header with mobile drawer, 5-column footer.

**Application (`/app`, protected by middleware + server layout):** dashboard (KPIs + charts) · budgets (CRUD, per-plan limits) · budget lines · actuals (manual + CSV import to Storage) · variance analysis · scenario forecasting (saved) · AI assistant · integrations · notifications · settings · billing (plan, usage, payment history, upgrade). Auth: sign-up, login, logout, forgot/reset password, email callback.

**Calculations** (`lib/calc.ts`) are deterministic. The AI route sends only pre-computed figures to Gemini, requests a JSON schema, validates with Zod, meters credits per plan server-side, and refuses with a clear message if keys are missing.

## 6. Verification performed
- `tsc` clean; `next build` succeeds; all 28 sampled public routes return 200, unknown → 404.
- Unauthenticated `/app/*` → 307 to `/login`; `/api/ai/chat` → 401; webhook rejects missing/invalid signatures (400).
- `supabase/schema.sql` executed on a local PostgreSQL 16 with Supabase stubs, and RLS verified: users only see their own rows, cannot spoof `user_id`, cannot change their own `plan`/AI credits, trial plan limited to 1 budget by trigger, anon can insert (not read) demo requests.
- Desktop (1440) and mobile (390) screenshots compared with the reference homepage/pricing.

## 7. NOT verified / known limitations (please read)
- **Not run against your live Supabase project.** The schema has not been applied there (I only had the anon key), so live sign-up/login, uploads, and data CRUD are untested end-to-end. Run the SQL, then smoke-test.
- **Stripe webhook success path, and Gemini calls, were not exercised** (no webhook secret, service-role key or Gemini key supplied). Code paths are implemented; failures return explicit errors, never fake success.
- **Only CSV import is a live data connector.** The integrations directory lists systems for presentation; real connectors (QuickBooks, NetSuite…) need vendor credentials and are marked "On request" in-app.
- **Reference audit limits:** inspected publicly reachable pages with a headless browser; the logged-in product (app.datarails.com) was not accessed. Some below-the-fold sections render blank until scrolled, so those were rebuilt from text content and structure. Photography and proprietary illustrations were not copied; they are recreated with CSS/SVG or left as gradients (e.g. the story carousel has no photo).
- **All customer names, quotes, ratings, metrics, leadership names, addresses and badges are fictional placeholders** (clearly marked "sample" where shown). Replace with real, verifiable content before launch. Legal pages are template stubs for counsel.
- Fidelity is close in structure, palette (`#F93576` accent, `#0C142B` / `#0F0C24` navy, Poppins) and spacing, not pixel-identical.
- Customers/blog detail pages share templates; long-form article text is brief.
