/** Structured deal-price presentation. Prices come only from post frontmatter. */

export function formatPrice(value: number): string {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

export type DealPriceView = {
  priceLabel: string;
  listLabel: string | null;
  pctOff: number | null;
  ended: boolean;
} | null;

/**
 * Returns null when the post carries no structured price (callers then keep
 * the text-only treatment). The discount is always computed here — never
 * typed by hand. An ended deal (dealEndsAt in the past at build time) is
 * flagged so the caller can mute the whole price block.
 */
export function dealPriceView(
  data: { price?: number; listPrice?: number; dealEndsAt?: Date },
  now: Date = new Date(),
): DealPriceView {
  if (typeof data.price !== "number") return null;
  const ended = data.dealEndsAt ? data.dealEndsAt.getTime() < now.getTime() : false;
  const hasList = typeof data.listPrice === "number" && data.listPrice > data.price;
  return {
    priceLabel: formatPrice(data.price),
    listLabel: hasList ? formatPrice(data.listPrice as number) : null,
    pctOff: hasList ? Math.round((1 - data.price / (data.listPrice as number)) * 100) : null,
    ended,
  };
}
