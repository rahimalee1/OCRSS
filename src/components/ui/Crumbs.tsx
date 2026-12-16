import Link from "next/link";
import { abs } from "@/lib/site";
import JsonLd from "./JsonLd";

/** Trail above a detail page, with the matching structured data. */
export default function Crumbs({ section, href, title, path }: { section: string; href: string; title: string; path: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <Link href={href} className="arc font-semibold">{section}</Link>
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: section, item: abs(href) },
            { "@type": "ListItem", position: 3, name: title, item: abs(path) },
          ],
        }}
      />
    </nav>
  );
}
