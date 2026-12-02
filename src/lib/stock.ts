/** Stock rules, kept free of catalogue data so client components can use it. */

export type StockState = "in_stock" | "low_stock" | "sold_out";

/** At or below this many units a product or size counts as low stock. */
export const LOW_STOCK_THRESHOLD = 3;

export function stockState(units: number): StockState {
  if (units <= 0) return "sold_out";
  if (units <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

export function stockLabel(units: number): string {
  switch (stockState(units)) {
    case "sold_out":
      return "Sold out";
    case "low_stock":
      return units === 1 ? "Only 1 left" : `Only ${units} left`;
    default:
      return "In stock";
  }
}
