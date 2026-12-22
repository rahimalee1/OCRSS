/** The amount in cents, or null when the text is not a plain amount such as "25" or "25.50". */
export function toCents(value: unknown): number | null {
  const text = typeof value === "number" ? String(value) : value;
  if (typeof text !== "string" || !/^\d{1,6}(\.\d{1,2})?$/.test(text.trim())) return null;
  return Math.round(Number(text) * 100);
}

/** "25", "25.50" or "1,000": how a paid amount is shown. */
export function fromCents(cents: number | null | undefined): string {
  const amount = (cents ?? 0) / 100;
  return amount.toLocaleString("en-CA", { minimumFractionDigits: amount % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
