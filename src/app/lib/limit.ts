/**
 * Counts requests per visitor in this server's memory. Vercel may run several servers and restarts
 * them, so this slows abuse down but is not a hard limit. A hard one belongs in Vercel's firewall.
 */
const seen = new Map<string, { count: number; until: number }>();
const MAX_KEYS = 5000;

/** Counts one more use. False when this key already had `max` in the current window. */
export function allow(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = seen.get(key);
  if (entry && entry.until > now) return ++entry.count <= max;
  if (seen.size >= MAX_KEYS) {
    for (const [k, v] of seen) if (v.until <= now) seen.delete(k);
    // Still full: drop the oldest, so memory cannot grow without end.
    if (seen.size >= MAX_KEYS) seen.delete(seen.keys().next().value!);
  }
  seen.set(key, { count: 1, until: now + windowMs });
  return true;
}

export const forget = (key: string) => void seen.delete(key);

/** The visitor's address. Vercel sets these headers itself, so a visitor cannot choose them. */
export function visitor(headers: Headers | Record<string, any> | undefined): string {
  const get = (name: string) => (headers instanceof Headers ? headers.get(name) : headers?.[name]);
  return String(get("x-real-ip") || get("x-forwarded-for") || "unknown").split(",")[0].trim();
}
