import { unstable_cache } from "next/cache";
import { readJson, writeJson } from "./cloudinary-json";

export const SITE_IMAGE_KEYS = [
  "logo",
  "homeHero",
  "donateBanner",
  "aboutBanner",
  "aboutUs",
  "aboutCtaBg",
  "servicesBanner",
  "contactBanner",
  "contactFormImage",
  "eventsBanner",
  "volunteerBg",
] as const;

export type SiteImageKey = (typeof SITE_IMAGE_KEYS)[number];
export type SiteImagesConfig = Record<SiteImageKey, string>;

const CONFIG_ID = "config/site-images";
export const SITE_IMAGES_TAG = "site-images";

const DEFAULT_SITE_IMAGES: SiteImagesConfig = {
  logo: "/brand/mark.svg",
  homeHero: "/photos/sisters-1200.webp",
  donateBanner: "/photos/oak-1200.webp",
  aboutBanner: "/photos/gathering-1200.webp",
  aboutUs: "/photos/seated-1200.webp",
  aboutCtaBg: "/photos/canopy-1200.webp",
  servicesBanner: "/photos/reading-1200.webp",
  contactBanner: "/photos/city-1200.webp",
  contactFormImage: "/photos/support-1200.webp",
  eventsBanner: "/photos/gathering-1200.webp",
  volunteerBg: "/photos/pair-1200.webp",
};

/**
 * Before there was a Logo slot, the client uploaded the new logo into two page banners.
 * Those exact files are ignored there (nothing is deleted) until a new banner is uploaded.
 */
const LOGO_IN_BANNER = ["contactBanner-1788208282647", "eventsBanner-1788206629986"];

/** Only real uploads count. Older saves also stored the previous theme's default paths. */
function uploadsOnly(stored: Partial<SiteImagesConfig> | null): Partial<SiteImagesConfig> {
  const out: Partial<SiteImagesConfig> = {};
  for (const key of SITE_IMAGE_KEYS) {
    const url = stored?.[key];
    if (url?.startsWith("http") && !LOGO_IN_BANNER.some((id) => url.includes(id))) out[key] = url;
  }
  return out;
}

const cachedUploads = unstable_cache(
  async () => uploadsOnly(await readJson<Partial<SiteImagesConfig>>(CONFIG_ID)),
  ["site-images-v2"],
  { tags: [SITE_IMAGES_TAG], revalidate: 300 }
);

export function getDefaultSiteImages(): SiteImagesConfig {
  return { ...DEFAULT_SITE_IMAGES };
}

/** For public pages: cached, and falls back to defaults when Cloudinary is unavailable. */
export async function getSiteImages(): Promise<SiteImagesConfig> {
  try {
    return { ...DEFAULT_SITE_IMAGES, ...(await cachedUploads()) };
  } catch {
    return getDefaultSiteImages();
  }
}

/** For the admin: always current. */
export async function getSiteImagesFresh(): Promise<SiteImagesConfig> {
  try {
    return { ...DEFAULT_SITE_IMAGES, ...uploadsOnly(await readJson(CONFIG_ID)) };
  } catch {
    return getDefaultSiteImages();
  }
}

/** Saves one upload on top of what is stored. Throws if the stored file cannot be read, so it is never wiped. */
export async function saveSiteImage(key: SiteImageKey, url: string): Promise<SiteImagesConfig> {
  const next = { ...((await readJson<Partial<SiteImagesConfig>>(CONFIG_ID)) ?? {}), [key]: url };
  await writeJson(CONFIG_ID, next);
  return { ...DEFAULT_SITE_IMAGES, ...uploadsOnly(next) };
}
