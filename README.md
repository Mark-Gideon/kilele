# Kilele Group website

The combined site for **Kilele Farms Market** (goat meat shop), **Kilele Gardens** (upcoming choma lounge) and **Kilele Systems** (websites & systems).
Built with Next.js 14 (App Router), TypeScript, Tailwind CSS and Supabase, with M-Pesa Daraja STK Push and WhatsApp ordering.

> Status: first version (draft content, sample data, placeholder illustrations). See "Before launch" below.

## Run it locally

```bash
npm install
cp .env.example .env.local
npm run dev
# open http://localhost:3000
```

It runs **without** Supabase or M-Pesa keys: orders, club sign-ups and drinks accounts are kept in memory (lost on restart), and M-Pesa checkout falls back to "Confirm on WhatsApp".

## Where to change things

| What | File |
| --- | --- |
| **Colours, fonts, corner radius** (designer's palette goes here) | `src/theme/theme.css` |
| Phone, WhatsApp, emails, hours, zones, fees, cut-offs, feature switches | `src/config/site.ts` |
| Products, prices, cuts, whole-goat tiers, combos | `src/data/products.ts` |
| Saturday Drop / traceability (sample) | `src/data/batches.ts` |
| Drinks catalogue (placeholder) | `src/data/drinks.ts` |
| Journal posts | `src/data/posts.ts` |
| Systems packages & portfolio | `src/data/systems.ts` |
| Logo (concept) | `src/components/Logo.tsx` |
| Placeholder artwork → real photos | `src/components/Art.tsx` (swap for `next/image`) |

## Features

- Home with live **Saturday Drop** strip, journey, **Know Your Goat** traceability, three-division doors, club sign-up
- **Market**: categories, product pages with **cut configurator** (weight, cut, preparation), **whole goat** (size tiers, processing, event date, 50% deposit, Share a Goat link), **Choma Planner**, cart drawer with upsells
- **Checkout**: delivery zones with fees, time slots, **M-Pesa STK Push** (Daraja) with payment polling, or **WhatsApp** checkout with the order pre-written; prices re-checked on the server
- **Order tracking** page
- **Mbuzi Club** waitlist with neighbourhood + referral code + first-order discount (verified server-side when Supabase is on)
- **Drinks (restricted)**: separate section behind phone + PIN sign-in and age verification (staff approval in production), orders flagged for rider ID check. Off unless `NEXT_PUBLIC_DRINKS_ENABLED=true`
- **Gardens** teaser with invite list, **Systems** packages and quote form, **Journal**, About, Contact, draft policies
- Local SEO pages: `/areas/ruaka`, `/areas/kiambu-road`, `/areas/utawala`; sitemap, robots, structured data
- `/table/[number]` placeholder for Phase 3 QR table ordering

## Connect Supabase

1. Create a project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run.
3. Project Settings → API → copy the URL and **service_role** key into `.env.local` (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`). Keep the service key secret — server only.
4. To approve a drinks account: Table editor → `drinks_accounts` → set `status` to `verified` after checking the customer's ID.

## Connect M-Pesa (sandbox first)

1. Create an app on the Safaricom Daraja portal and enable **Lipa na M-Pesa Sandbox**.
2. Put the consumer key/secret and the sandbox passkey in `.env.local`; shortcode `174379`.
3. The callback URL must be public HTTPS. Deploy to Vercel (or use an ngrok tunnel) and set `MPESA_CALLBACK_URL=https://<domain>/api/mpesa/callback?token=<MPESA_CALLBACK_SECRET>`.
4. When the company Till is ready: apply for Go Live on Daraja, set `MPESA_ENV=production`, the production keys, `MPESA_TRANSACTION_TYPE=CustomerBuyGoodsOnline`, `MPESA_SHORTCODE` (store number) and `MPESA_PARTY_B` (till number).

## Deploy (Vercel)

1. Push to GitHub, import the repo in Vercel.
2. Add the environment variables from `.env.example` (production values).
3. Add the domain `kilelegroup.co.ke` in Vercel → Domains and point your DNS at it.

## Before launch

- [ ] Real phone/WhatsApp, emails and hours in `src/config/site.ts`
- [ ] Real prices, products and delivery fees
- [ ] Real photos (replace `<Art>` placeholders)
- [ ] Designer's palette and final logo (`theme.css`, `Logo.tsx`)
- [ ] Replace sample batch data with the admin / `batches` table (next phase)
- [ ] Policies reviewed by an advocate; licence details in the footer
- [ ] `NEXT_PUBLIC_DRINKS_ENABLED=false` until licensed; `AGE_VERIFICATION_MODE=manual` in production
- [ ] M-Pesa Go Live with the company Till

## Next phase

Admin dashboard (create drops and batches, confirm weights, dispatch orders, export the club list, sales by neighbourhood), Share a Goat group payments, WhatsApp Business API notifications, Gardens bookings and QR table ordering.
