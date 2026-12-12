# Meridian Motors

A mobile-first dealership storefront: browse inspected inventory, compare
specifications, and send an order request. Built with Next.js (App Router) and
Supabase, with server-side validation shared through Zod schemas.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

No configuration is required for a local preview. Without Supabase credentials
the app reads the bundled seed inventory and stores orders in memory (they reset
when the server restarts).

## Connect Supabase

1. Create a project at https://supabase.com.
2. Open the SQL editor and run [`supabase/schema.sql`](supabase/schema.sql). This
   creates the `cars` and `orders` tables, indexes, RLS policies, and seed rows.
3. Copy `.env.example` to `.env.local` and fill in:

```bash
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<anon-public-key>
```

4. Restart `npm run dev`.

The anon key is only used server-side. Row Level Security allows the public to
read `cars` and insert `orders`; authenticated staff can later read/update orders
from a worker dashboard.

## Project structure

```
src/
  app/                     routes (home, /cars/[id], not-found)
  components/
    cars/                  car card + client-side inventory browser
    layout/                header + footer
    orders/                order request form
    ui/                    button, badge, form field primitives
  features/
    cars/                  car schema, seed data, repository, service
    orders/                order schema, repository, server action
  lib/
    supabase/server.ts     server-side Supabase client (optional)
    utils.ts               formatting + class helpers
supabase/schema.sql        database schema, RLS, seed data
```

## Data flow

- `features/*/schema.ts` defines the fixed structures with Zod.
- `features/*/repository.ts` is the data layer. It switches between Supabase and
  the in-memory seed implementation automatically based on environment variables.
- `features/orders/actions.ts` is a Server Action that re-validates every
  submission server-side (never trusting the client) before writing an order.
- `features/cars/service.ts` exposes read helpers to Server Components.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build + type check
npm run lint     # eslint
```
