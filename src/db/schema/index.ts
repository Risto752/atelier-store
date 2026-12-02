// Drizzle schema entry point: every table file in this folder must be
// re-exported here, or neither drizzle-kit nor the auth adapter will see it.
// Better Auth tables can be generated with: npx @better-auth/cli generate
export * from "./catalog";
