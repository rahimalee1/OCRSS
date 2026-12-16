const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "").replace("://www.", "://");

/** Canonical origin. A localhost value (used for local Stripe redirects) must never reach Google. */
export const SITE_URL =
  fromEnv && !/localhost|127\.0\.0\.1/.test(fromEnv) ? fromEnv : "https://ocrssbc.com";

export const ORG_NAME = "Oromo Cultural Resettlement Services Society";
export const ORG_SHORT = "OCRSS";
export const ORG_DESCRIPTION =
  "OCRSS is a Vancouver non-profit helping Oromo refugees, immigrants and other newcomers in British Columbia with housing, language, orientation and community.";
/** From the society's constitution, filed with BC Registries on January 7, 2026. */
export const INCORPORATION_NO = "S0080269";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** Search results cut descriptions near 160 characters, so long ones end on a whole word. */
const clip = (text: string) => (text.length <= 158 ? text : `${text.slice(0, 155).replace(/[\s,.]+\S*$/, "")}...`);

/** Page metadata with canonical, Open Graph and Twitter fields filled in. */
export function pageMeta(opts: { title: string; description: string; path: string; type?: "website" | "article" }) {
  const { title, path, type = "website" } = opts;
  const description = clip(opts.description);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: ORG_SHORT, locale: "en_CA", images: ["/og.jpg"] },
    twitter: { card: "summary_large_image" as const, title, description, images: ["/og.jpg"] },
  };
}
