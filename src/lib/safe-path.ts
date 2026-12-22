/**
 * The address as a path on this site, or null when a browser would leave the site for it.
 * It is resolved the way a browser does it, because browsers skip tabs and turn "\" into "/".
 */
export function safePath(value: unknown): string | null {
  if (typeof value !== "string" || !value.startsWith("/")) return null;
  const base = "https://this-site.invalid";
  try {
    const url = new URL(value, base);
    if (url.origin !== base || url.pathname.startsWith("//")) return null;
    return url.pathname + url.search;
  } catch {
    return null;
  }
}
