# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Stack

Next.js 16 (App Router, Turbopack) + React 19 + TypeScript (strict) + Tailwind CSS v4 + Better Auth + Drizzle ORM on Neon Postgres. The project is an early scaffold: the only app tables are the product catalogue (categories, products, stock); no auth methods or test framework exist yet.

Because this Next.js version differs from training data (see AGENTS.md), check `node_modules/next/dist/docs/` (`01-app/` for App Router) before using any Next.js API. `next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change caching/rendering semantics — read the relevant docs before writing data-fetching code.

## Commands

```bash
npm run dev          # dev server (http://localhost:3000)
npm run build        # production build
npm run lint         # ESLint (flat config, eslint-config-next core-web-vitals + typescript)
npm run typecheck    # tsc --noEmit
npm run db:generate  # generate SQL migrations from the Drizzle schema into ./drizzle
npm run db:migrate   # apply migrations
npm run db:push      # push schema directly (prototyping only)
npm run db:seed      # upsert the sample catalogue from src/db/seed-data.ts (re-runnable)
npm run db:studio    # Drizzle Studio
```

There is no test runner configured. Verify changes with `npm run lint && npm run typecheck`.

Environment: copy `.env.example` to `.env.local` and set `DATABASE_URL` (Neon pooled string), `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_APP_URL`. `drizzle.config.ts` and `src/db/index.ts` throw at load time if `DATABASE_URL` is missing.

## Architecture

- **Path alias**: `@/*` → `src/*`.
- **Database** (`src/db/`): `index.ts` exports a single `db` Drizzle client using the Neon HTTP driver (`drizzle-orm/neon-http` — no interactive transactions). It is `server-only`. `schema/index.ts` is the one schema entry point used by both the runtime client and drizzle-kit; every table file in `src/db/schema/` must be re-exported from it, or neither migrations nor the auth adapter will see it.
- **Auth**: `src/lib/auth.ts` is the server-side Better Auth instance (`server-only`) using the Drizzle adapter with the full schema. No providers/methods are configured yet. The `nextCookies()` plugin must remain **last** in `plugins`. `src/lib/auth-client.ts` is the browser React client (base URL from `NEXT_PUBLIC_APP_URL`). All auth HTTP traffic goes through the catch-all `src/app/api/auth/[...all]/route.ts`.
- **Auth tables** are not created yet. To add them: `npx @better-auth/cli generate --output src/db/schema/auth.ts`, re-export from `src/db/schema/index.ts`, then `npm run db:generate && npm run db:migrate`.
- **Styling**: Tailwind v4 via the `@tailwindcss/turbopack` loader configured in `next.config.ts` (no `tailwind.config` / PostCSS config). Theme tokens live in `src/app/globals.css` under `@theme inline`.
- Layouts use Next's global typed props (e.g. `LayoutProps<"/">`) rather than hand-written prop types.

## Database conventions

- **Scope**: the catalogue is deliberately just `categories`, `products` and `product_stock` (`src/db/schema/catalog.ts`). Don't add carts, orders, payments, reviews, wishlists or product variants unless asked.
- **Schema changes** go through `db:generate` + `db:migrate`, with the generated SQL in `drizzle/` committed. `db:push` is only for throwaway prototyping.
- **Categories** are one self-referencing table, two levels: rows with no `parent_id` are departments, their children are categories. A product references its leaf category; its department is that category's parent. URLs (`href`) are derived from slugs, never stored.
- **Stock** is per size, one `product_stock` row per size (`"One size"` for single-size items). Product availability is the sum; "Sold out" is computed from stock, not stored as a badge.
- **Prices** are integers in whole USD.
- **Ordered lists that belong to one product** (images, detail bullets) live on the product row (`jsonb` / `text[]`), not in their own tables.
- **Reads** go only through `src/db/queries/` (`server-only`), each function `"use cache"` + `cacheLife` + `cacheTag("products")`, mapping rows to the UI types in `src/lib/products.ts`. Keep that file free of DB imports so client components can use it. Any catalogue write must revalidate the `products` tag.
- **Atomic multi-statement writes** use `db.batch()`: the neon-http driver has no interactive transactions.
- **Scripts outside Next** (e.g. `src/db/seed.ts`) create their own Drizzle client and must not import `@/db`, which is `server-only`. Seeds upsert by natural keys (slugs, `(product_id, size)`) so they can be re-run.
- **Builds need a migrated and seeded database**: `generateStaticParams` for `/products/[slug]` reads slugs from it, and Cache Components fails the build on an empty list.
