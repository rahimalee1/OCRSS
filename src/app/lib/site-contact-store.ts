import { unstable_cache } from "next/cache";
import { readJson, writeJson } from "./cloudinary-json";
import { DEFAULT_SITE_CONTACT, type SiteContactConfig } from "./site-contact";

const CONFIG_ID = "config/site-contact";
export const SITE_CONTACT_TAG = "site-contact";

/** Saved fields on top of the defaults; an empty saved field falls back to its default. */
function merge(stored: Partial<SiteContactConfig> | null): SiteContactConfig {
  const filled = Object.fromEntries(Object.entries(stored ?? {}).filter(([, v]) => v?.trim()));
  return { ...DEFAULT_SITE_CONTACT, ...filled };
}

const cachedContact = unstable_cache(
  async () => readJson<Partial<SiteContactConfig>>(CONFIG_ID),
  ["site-contact"],
  { tags: [SITE_CONTACT_TAG], revalidate: 300 }
);

export async function getSiteContact(): Promise<SiteContactConfig> {
  try {
    return merge(await cachedContact());
  } catch {
    return { ...DEFAULT_SITE_CONTACT };
  }
}

export async function getSiteContactFresh(): Promise<SiteContactConfig> {
  try {
    return merge(await readJson(CONFIG_ID));
  } catch {
    return { ...DEFAULT_SITE_CONTACT };
  }
}

export async function saveSiteContact(partial: Partial<SiteContactConfig>): Promise<SiteContactConfig> {
  const next = { ...((await readJson<Partial<SiteContactConfig>>(CONFIG_ID)) ?? {}), ...partial };
  await writeJson(CONFIG_ID, next);
  return merge(next);
}
