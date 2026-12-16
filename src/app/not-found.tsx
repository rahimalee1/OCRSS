import type { Metadata } from "next";
import Link from "next/link";
import { NAV } from "@/content/nav";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main>
      <PageHero title="This branch ends here" lead="The page you were looking for has moved or never grew. Here are some that did." photo="canopy" bare>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">Go home</Link>
          <Link href="/services" className="btn btn-line">Find support</Link>
        </div>
        <p className="mt-6 flex flex-wrap gap-x-7">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="arc font-semibold">{n.label}</Link>)}
        </p>
      </PageHero>
    </main>
  );
}
