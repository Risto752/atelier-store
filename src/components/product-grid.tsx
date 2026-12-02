import type { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

/**
 * Listing grid (2 → 3 → 4 columns). In the 3-column range the list is
 * trimmed to a multiple of 3 so no row is left half-empty.
 */
export function ProductGrid({ products }: { products: Product[] }) {
  const tabletCount = Math.max(3, products.length - (products.length % 3));

  return (
    <ul className="grid-products">
      {products.map((product, index) => (
        <li
          key={product.slug}
          className={index >= tabletCount ? "md:max-xl:hidden" : undefined}
        >
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
