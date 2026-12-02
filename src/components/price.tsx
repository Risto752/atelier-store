import { formatPrice } from "@/lib/catalog";

/** Price with optional sale state; shared by cards and the product page. */
export function Price({
  price,
  compareAt,
  className = "",
}: {
  price: number;
  compareAt?: number;
  className?: string;
}) {
  if (compareAt === undefined) {
    return <p className={`price ${className}`}>{formatPrice(price)}</p>;
  }

  return (
    <p className={`price ${className}`}>
      <span className="sr-only">Sale price </span>
      <span className="text-sale">{formatPrice(price)}</span>{" "}
      <span className="sr-only">, was </span>
      <s className="text-muted">{formatPrice(compareAt)}</s>
    </p>
  );
}
