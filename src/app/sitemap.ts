import type { MetadataRoute } from "next";
import { EVENTS } from "@/content/events";
import { NAV } from "@/content/nav";
import { SERVICES } from "@/content/services";
import { abs } from "@/lib/site";
import { getStories } from "@/utils/markdown";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/") },
    ...NAV.map((n) => ({ url: abs(n.href) })),
    ...SERVICES.map((s) => ({ url: abs(`/services/${s.slug}`) })),
    ...EVENTS.map((e) => ({ url: abs(`/events/${e.slug}`) })),
    ...getStories().map((s) => ({ url: abs(`/blog/${s.slug}`), lastModified: s.date })),
    { url: abs("/credits") },
  ];
}
