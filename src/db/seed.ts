/**
 * Loads the seed catalogue (./seed-data.ts) into the database.
 * Run with `npm run db:seed` after `npm run db:migrate`. Safe to re-run:
 * rows are upserted by slug, and stock rows for sizes no longer listed are removed.
 *
 * Uses its own client because src/db/index.ts is `server-only`.
 */

import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";
import { and, eq, isNull, notInArray, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";
import { categories, products, productStock } from "./schema";
import { seedCategories, seedProducts } from "./seed-data";

config({ path: [".env.local", ".env"], quiet: true });

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

const db = drizzle({ client: neon(process.env.DATABASE_URL), schema });

async function upsertCategory(
  slug: string,
  name: string,
  position: number,
  parentId: number | null,
): Promise<number> {
  const [row] = await db
    .insert(categories)
    .values({ slug, name, position, parentId })
    .onConflictDoUpdate({
      target: [categories.parentId, categories.slug],
      set: { name, position },
    })
    .returning({ id: categories.id });
  return row.id;
}

async function seedCategoryTree(): Promise<Map<string, number>> {
  const ids = new Map<string, number>();

  for (const [i, dept] of seedCategories.entries()) {
    const deptId = await upsertCategory(dept.slug, dept.name, i, null);
    ids.set(dept.slug, deptId);

    for (const [j, child] of dept.children.entries()) {
      ids.set(`${dept.slug}/${child.slug}`, await upsertCategory(child.slug, child.name, j, deptId));
    }
  }
  return ids;
}

async function seedProductRows(categoryIds: Map<string, number>): Promise<void> {
  // Seed products are listed newest first; space created_at a minute apart.
  const newest = Date.now();

  for (const [i, p] of seedProducts.entries()) {
    const categoryId = categoryIds.get(p.category);
    if (categoryId === undefined) {
      throw new Error(`Unknown category "${p.category}" for product "${p.slug}"`);
    }

    const values = {
      slug: p.slug,
      categoryId,
      name: p.name,
      detail: p.detail,
      sku: p.sku,
      price: p.price,
      compareAt: p.compareAt ?? null,
      badge: p.badge ?? null,
      description: p.description,
      details: p.details,
      care: p.care,
      images: p.images,
      createdAt: new Date(newest - i * 60_000),
    };
    const { slug, ...update } = values;

    const productId = sql`(select ${products.id} from ${products} where ${products.slug} = ${slug})`;
    const sizes = p.sizes.map((s) => s.label);

    // neon-http has no interactive transactions; a batch runs atomically.
    await db.batch([
      db.insert(products).values(values).onConflictDoUpdate({ target: products.slug, set: update }),
      db
        .delete(productStock)
        .where(and(eq(productStock.productId, productId), notInArray(productStock.size, sizes))),
      db
        .insert(productStock)
        .values(
          p.sizes.map((s, position) => ({
            productId,
            size: s.label,
            quantity: s.stock,
            position,
          })),
        )
        .onConflictDoUpdate({
          target: [productStock.productId, productStock.size],
          set: {
            quantity: sql`excluded.quantity`,
            position: sql`excluded.position`,
          },
        }),
    ]);
  }
}

async function main() {
  const categoryIds = await seedCategoryTree();
  await seedProductRows(categoryIds);

  const [counts] = await db
    .select({
      departments: sql<number>`(select count(*)::int from ${categories} where ${isNull(categories.parentId)})`,
      categories: sql<number>`(select count(*)::int from ${categories} where ${categories.parentId} is not null)`,
      products: sql<number>`(select count(*)::int from ${products})`,
      stockRows: sql<number>`(select count(*)::int from ${productStock})`,
    })
    .from(sql`(select 1) as one`);

  console.log("Seeded catalogue:", counts);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
