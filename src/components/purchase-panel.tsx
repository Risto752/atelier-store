"use client";

import { useId, useState } from "react";
import { StockStatus } from "./stock-status";
import type { Size } from "@/lib/products";

/**
 * Size selection and add-to-bag. There is no cart yet: adding only shows a
 * confirmation. Wire `onAdd` to a Server Action once a cart exists.
 */
export function PurchasePanel({ sizes }: { sizes: Size[] }) {
  const singleSize = sizes.length === 1;
  const total = sizes.reduce((sum, s) => sum + s.stock, 0);
  const soldOut = total === 0;

  const [selected, setSelected] = useState<string | null>(
    singleSize && !soldOut ? sizes[0].label : null,
  );
  const [error, setError] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const errorId = useId();

  const selectedSize = sizes.find((s) => s.label === selected);

  function onAdd() {
    if (!selectedSize) {
      setError(true);
      return;
    }
    setAdded(selectedSize.label);
  }

  return (
    <div className="stack gap-6">
      {!singleSize && (
        <fieldset aria-describedby={error ? errorId : undefined}>
          <legend className="eyebrow mb-3">Size</legend>
          <div className="grid grid-cols-5 gap-2">
            {sizes.map((size) => {
              const unavailable = size.stock === 0;
              return (
                <label key={size.label} className="relative">
                  <input
                    type="radio"
                    name="size"
                    value={size.label}
                    disabled={unavailable}
                    checked={selected === size.label}
                    onChange={() => {
                      setSelected(size.label);
                      setError(false);
                      setAdded(null);
                    }}
                    className="peer sr-only"
                  />
                  <span className="grid h-11 cursor-pointer place-items-center border border-line text-caption transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:cursor-not-allowed peer-disabled:bg-surface peer-disabled:text-subtle peer-disabled:line-through hover:border-ink peer-disabled:hover:border-line">
                    {size.label}
                    {unavailable && <span className="sr-only">, sold out</span>}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      <div aria-live="polite" className="min-h-5">
        {selectedSize && !singleSize ? (
          <StockStatus units={selectedSize.stock} prefix={`${selectedSize.label}:`} />
        ) : (
          <StockStatus units={singleSize ? sizes[0].stock : total} />
        )}
      </div>

      <div className="stack gap-3">
        <button
          type="button"
          onClick={onAdd}
          disabled={soldOut}
          className="btn btn-primary btn-lg btn-block"
        >
          {soldOut ? "Sold out" : "Add to bag"}
        </button>
        {error && (
          <p id={errorId} role="alert" className="text-caption text-error">
            Please select a size.
          </p>
        )}
        {added && (
          <p role="status" className="text-caption">
            Added to your bag (size {added}).
          </p>
        )}
        {soldOut && (
          <p className="text-caption text-muted">
            This piece is currently unavailable. Contact Client Services to be
            notified if it returns.
          </p>
        )}
      </div>
    </div>
  );
}
