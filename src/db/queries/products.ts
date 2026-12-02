import "server-only";

import { asc, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/db";
import { categories, productStock, type products } from "@/db/schema";
import type { Category, Product } from "@/lib/products";

/** Tag for every cached catalogue read: revalidate it after catalogue writes. */
export const PRODUCTS_TAG = "products";

type CategoryRow = typeof categories.$inferSelect;
type ProductRow = typeof products.$inferSelect & {
  category: CategoryRow & { parent: CategoryRow | null };
  stock: (typeof productStock.$inferSelect)[];
};

/** Relations every storefront product read loads. */
const productRelations = {
  category: { with: { parent: true } },
  stock: { orderBy: asc(productStock.position) },
} as const;

function toCategory(row: CategoryRow, parent: CategoryRow | null): Category {
  return {
    name: row.name,
    href: parent ? `/${parent.slug}/${row.slug}` : `/${row.slug}`,
  };
}

function toProduct(row: ProductRow): Product {
  const { category } = row;
  const department = category.parent ?? category;

  return {
    slug: row.slug,
    name: row.name,
    detail: row.detail,
    sku: row.sku,
    price: row.price,
    compareAt: row.compareAt ?? undefined,
    badge: row.badge ?? undefined,
    department: toCategory(department, null),
    category: toCategory(category, category.parent),
    description: row.description,
    details: row.details,
    care: row.care,
    sizes: row.stock.map((s) => ({ label: s.size, stock: s.quantity })),
    images: row.images,
  };
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const rows = await db.query.products.findMany({ columns: { slug: true } });
  return rows.map((row) => row.slug);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const row = await db.query.products.findFirst({
    where: (p, { eq }) => eq(p.slug, slug),
    with: productRelations,
  });
  return row ? toProduct(row) : undefined;
}

/** Newest products first. */
export async function getNewArrivals(limit = 8): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const rows = await db.query.products.findMany({
    orderBy: (p, { desc }) => [desc(p.createdAt), desc(p.id)],
    limit,
    with: productRelations,
  });
  return rows.map(toProduct);
}

/** Other products, same department first, then newest. */
export async function getRelatedProducts(slug: string, count = 4): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(PRODUCTS_TAG);

  const current = await db.query.products.findFirst({
    where: (p, { eq }) => eq(p.slug, slug),
    columns: {},
    with: { category: { columns: { id: true, parentId: true } } },
  });
  // A product's department is its category's parent, or the category itself.
  const departmentId = current ? (current.category.parentId ?? current.category.id) : null;

  const rows = await db.query.products.findMany({
    where: (p, { ne }) => ne(p.slug, slug),
    orderBy: (p, { desc }) => [
      sql`(select coalesce(c.parent_id, c.id) from ${categories} c where c.id = ${p.categoryId}) = ${departmentId} desc nulls last`,
      desc(p.createdAt),
      desc(p.id),
    ],
    limit: count,
    with: productRelations,
  });
  return rows.map(toProduct);
}
