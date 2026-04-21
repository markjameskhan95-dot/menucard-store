# menucard-store

Public-facing Next.js 14 storefront for MenuCard. Hosts:

- The marketing landing (`/`, `/about`, `/pricing`)
- Each customer's store page at `/s/[slug]`

## Requirements

- Node.js 20+
- pnpm 9+

## Getting started

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Dev server runs on [http://localhost:3001](http://localhost:3001).

## Stack

- Next.js 14 App Router, JavaScript (no TypeScript).
- Plain CSS, mobile-first, accessible.
- Store pages are ISR (`revalidate = 3600`) with Server Components fetching
  `/api/v1/public/store/:slug` from the backend.
- `sitemap.js` and `robots.js` emit dynamic SEO metadata based on the list of
  published stores from the backend.
- Order submission is a "fire-and-forget" `POST /public/orders` that runs in
  the browser; errors are silently ignored — the user continues to WhatsApp.
