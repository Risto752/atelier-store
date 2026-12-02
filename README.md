# Atelier Store

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Better Auth + Drizzle ORM + Neon Postgres.

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in DATABASE_URL and BETTER_AUTH_SECRET
npm run dev
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run db:generate` | Generate SQL migrations from the Drizzle schema |
| `npm run db:migrate` | Apply migrations |
| `npm run db:push` | Push schema directly (prototyping) |
| `npm run db:studio` | Open Drizzle Studio |

## Structure

```
src/
  app/
    api/auth/[...all]/route.ts  # Better Auth route handler
  db/
    index.ts                    # Drizzle client (Neon HTTP driver)
    schema/index.ts             # Schema entry point (no tables yet)
  lib/
    auth.ts                     # Better Auth server instance
    auth-client.ts              # Better Auth React client
drizzle.config.ts               # drizzle-kit config
```

## Next steps

- Generate the Better Auth tables: `npx @better-auth/cli generate --output src/db/schema/auth.ts`,
  re-export them from `src/db/schema/index.ts`, then `npm run db:generate && npm run db:migrate`.
- Enable auth methods (e.g. `emailAndPassword`, social providers) in `src/lib/auth.ts`.
