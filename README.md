# Aesthetic Luxe Finds

**Affordable Luxury for Everyday Living.**

Aesthetic Luxe Finds is an editorial home decor guide and Amazon Associates affiliate platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, designed for Pinterest discovery traffic and seamless deployment on **Vercel**.

---

## Tech Stack

- **Framework:** Next.js 16.5.3 (App Router, Server Components, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4 (`Playfair Display` + `Inter` via `next/font/google`)
- **Icons:** `lucide-react`
- **Hosting Target:** Vercel (`*.vercel.app` free domain initially, custom domain optional later)

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure any optional keys:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

---

## Production Build

```bash
npm run lint
npm run build
npm run start
```

---

## Environment Variables

See `.env.example` for full documentation:

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional | Explicit canonical URL; defaults on Vercel to `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 Measurement ID (`G-...`), loaded after user consent. |
| `NEXT_PUBLIC_PINTEREST_URL` | Optional | Brand Pinterest profile URL shown in Footer and Contact page. |
| `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG` | Optional | Amazon Associates US tag reference. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public editorial contact email. |
| `NEWSLETTER_PROVIDER` / `NEWSLETTER_API_KEY` / `NEWSLETTER_AUDIENCE_ID` | Optional | Required to enable live email newsletter subscriptions (e.g., Resend). |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` | Optional | Required before enabling authenticated CMS database writes in `/admin`. |
| `ANALYTICS_WEBHOOK_URL` | Optional | Optional server-side endpoint for forwarding non-PII click telemetry. |

---

## Replacing Demonstration Catalog Items

All 30 initial catalog items in `src/data/products.ts` are marked `status: "demo"` with `verifiedPrice: null` and `amazonAffiliateUrl: null` so visitors are never sent to placeholder affiliate links or shown invented prices.

To publish real Amazon Associates products:
1. Update the item in `src/data/products.ts` (or connect Supabase CMS).
2. Set `amazonAffiliateUrl` to your real Amazon Special Link (`https://amzn.to/...`).
3. Set `status: "published"`.
4. Optionally set `verifiedPrice` and `lastVerifiedDate` from authorized Amazon Product Advertising API data or verified manual checks.

---

## High-Traffic & Pinterest Spike Architecture

- **CDN & Static/Cached Rendering:** Public category, product, collection, makeover, and article routes use Next.js `use cache` (`cacheLife('max')` + granular `cacheTag` entries) and static prerendering so public Pinterest traffic serves directly from Vercel's Edge/ISR CDN without per-request database queries.
- **Image Optimization & Lazy Loading:** `next.config.ts` enables `AVIF`/`WebP` optimization (`minimumCacheTTL: 2592000`) and immutable CDN headers for `/images/*`, while below-the-fold images lazy-load automatically.
- **Minimal Serverless Invocations & Click Deduplication:** Client-side filtering/favorites avoid backend invocations on public browsing. Outbound `affiliate_click` tracking deduplicates rapid duplicate clicks within a 5-second window and only invokes `/api/analytics` when `NEXT_PUBLIC_ENABLE_SERVER_ANALYTICS=true`.
- **Rate Limiting & Protected Writes:** `/api/newsletter` (with bot honeypot), `/api/analytics`, `/api/revalidate`, and `/api/admin/status` use sliding-window rate limiting (`src/lib/rate-limit.ts`, Upstash Redis REST when configured). Admin and cache-invalidation routes require Bearer token verification and send `Cache-Control: no-store`.
- **Indexed Database Ready:** `supabase/schema.sql` provides normalized tables, composite/GIN indexes, and Row-Level Security policies separating public published reads from admin writes.
- **Vercel Plan & Monitoring:** For commercial affiliate marketing traffic, deploy on an appropriate Vercel production plan (e.g., **Vercel Pro** for commercial terms, higher bandwidth, Observability, and WAF controls), monitor CDN cache hit rates and function invocations before scaling resources, and load-test before assuming peak concurrency targets.

---

## Vercel Deployment (Free `.vercel.app` Domain)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the default Next.js framework preset (`npm run build`, `.next` output).
4. Add any desired environment variables in Project Settings -> Environment Variables.
5. Deploy — Vercel automatically assigns `https://<project-name>.vercel.app`.
