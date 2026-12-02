import "server-only";

import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  // Providers and auth methods are intentionally not configured yet.
  // nextCookies must stay last in the plugins list.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
