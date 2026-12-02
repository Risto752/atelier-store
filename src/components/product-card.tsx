import Image from "next/image";
import Link from "next/link";
import { Price } from "./price";
import { productHref, productStock, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const soldOut = productStock(product) === "sold_out";
  const badge = soldOut ? "Sold out" : product.badge;
  const [image] = product.images;

  return (
    <article className="group relative">
      <div className="media-product media-cover media-zoom">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 80rem) 25vw, (min-width: 48rem) 33vw, 50vw"
        />
        {badge && (
          <span className="eyebrow absolute top-3 left-3 bg-paper px-2 py-1">
            {badge}
          </span>
        )}
      </div>

      <div className="mt-3 stack gap-1 text-center md:mt-4">
        <h3 className="text-body font-medium">
          {/* Stretched link: the whole card is clickable. */}
          <Link
            href={productHref(product)}
            className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-caption text-muted">{product.detail}</p>
        <Price price={product.price} compareAt={product.compareAt} />
      </div>
    </article>
  );
}
