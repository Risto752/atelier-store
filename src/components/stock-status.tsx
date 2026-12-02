import { stockLabel, stockState } from "@/lib/stock";

const dot = {
  in_stock: "bg-success",
  low_stock: "bg-warning",
  sold_out: "bg-subtle",
} as const;

const text = {
  in_stock: "text-ink",
  low_stock: "text-warning",
  sold_out: "text-muted",
} as const;

/** Coloured dot plus label; colour is never the only signal. */
export function StockStatus({
  units,
  prefix,
}: {
  units: number;
  /** e.g. "Size M:" when describing one size. */
  prefix?: string;
}) {
  const state = stockState(units);
  return (
    <p className={`flex items-center gap-2 text-caption ${text[state]}`}>
      <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[state]}`} />
      {prefix && <span className="text-muted">{prefix}</span>}
      {stockLabel(units)}
    </p>
  );
}
