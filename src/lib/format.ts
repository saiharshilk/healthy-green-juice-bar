import type { Price } from "@/content/site";

export const money = (n: number) => `$${n.toFixed(2)}`;

/** Per-size rows (prices only when showPrices is on), or null when there is nothing to show. */
export function priceRows(sizes: string[] | undefined, price: Price | undefined, showPrices: boolean) {
  const rows: { size?: string; price?: string }[] = [];
  if (sizes?.length) {
    for (const s of sizes) {
      const p =
        showPrices && price !== undefined ? (typeof price === "number" ? price : price[s]) : undefined;
      rows.push({ size: s, price: p !== undefined ? money(p) : undefined });
    }
  } else if (showPrices && typeof price === "number") {
    rows.push({ price: money(price) });
  }
  return rows.length ? rows : null;
}
