/**
 * Product types and pure helpers shared by server and client components.
 * Product data lives in the database: see src/db/queries/products.ts.
 */

import type { Img } from "./catalog";
import { stockState, type StockState } from "./stock";

export type Size = {
  label: string;
  /** Units available. 0 = sold out. */
  stock: number;
};

export type Category = {
  name: string;
  href: string;
};

export type Product = {
  slug: string;
  name: string;
  /** Short colour/material line shown under the name. */
  detail: string;
  sku: string;
  price: number;
  compareAt?: number;
  badge?: "New" | "Limited";
  department: Category;
  category: Category;
  description: string;
  details: string[];
  care: string;
  sizes: Size[];
  /** First image is the main shot used on cards. */
  images: Img[];
};

export function productHref(product: Pick<Product, "slug">): string {
  return `/products/${product.slug}`;
}

export function totalStock(product: Pick<Product, "sizes">): number {
  return product.sizes.reduce((sum, size) => sum + size.stock, 0);
}

export function productStock(product: Pick<Product, "sizes">): StockState {
  return stockState(totalStock(product));
}
