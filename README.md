# Watch Wishlist

Personal watch wishlist and price-tracking app (Phase 1: shell + seed + gallery).

## Stack

- Next.js App Router + TypeScript + Tailwind
- SQLite via Drizzle ORM (schema avoids SQLite-only features for a later Postgres path)
- Local-first; single-user, no auth in v1

## Setup

```bash
npm install
cp .env.example .env
npm run db:setup   # migrate + seed Watches (11 items)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` / `npm start` | Production build & serve |
| `npm run db:migrate` | Apply Drizzle migrations |
| `npm run db:seed` | Seed Watches + 11 items (skips if already seeded) |
| `npm run db:seed -- --force` | Clear & reseed |
| `npm run db:setup` | Migrate + seed |

The first request also auto-migrates and seeds an empty database.

## Environment

See `.env.example`. No secrets are required for Phase 1.

- `DATABASE_PATH` — SQLite file location
- `NTFY_TOPIC` / `NTFY_SERVER` — used when notifications land (Phase 4); ntfy is the default notifier
- `EBAY_CLIENT_ID` / `EBAY_CLIENT_SECRET` — Phase 3
- `ENABLE_SERPAPI` / `SERPAPI_KEY` — stub until Phase 5

## Security note (public hosting)

This app is **local-only / single-user** with **no authentication**. A **password gate (or equivalent access control) is required before any public hosting**. Do not expose it on the open internet as-is.

## Phase 1 scope

- App shell matching the parchment/espresso gallery layout
- Seeded Watches gallery with placeholder listings, Deal / Unverified badges
- Cards show **vs-retail %** (best total vs `referencePrice`), condition filter (Any / New / Used), size chip, last-checked, and sparkline when history exists
- `alertPrice` is for notifications / detail only — not gap-to-target on cards
- Minimal `/items/[id]` placeholder pages
- Thin stubs for price adapters, ntfy notifier, and scheduler (no live eBay/cron/notify)

## Phase 2

- Category and item create / edit / delete (sidebar Quick Actions + `/categories`)
- Item image upload or URL paste; banner upload unchanged
- Create/edit requires reference price, source, and date
- Mark bought with price paid; Bought panel in sidebar; undo purchase from item detail

Later phases add eBay pricing, scheduling, and notifications.
