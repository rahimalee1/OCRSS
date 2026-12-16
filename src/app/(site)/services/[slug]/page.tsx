import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { phoneToTel } from "@/app/lib/site-contact";
import { getSiteContact } from "@/app/lib/site-contact-store";
import LeafList from "@/components/sections/LeafList";
import PageHero from "@/components/sections/PageHero";
import StoryLink from "@/components/sections/StoryLink";
import Crumbs from "@/components/ui/Crumbs";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import SheetButton from "@/components/ui/SheetButton";
import { SERVICES } from "@/content/services";
import { SITE_URL, pageMeta } from "@/lib/site";
import { getStories } from "@/utils/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMeta({ title: `${service.title} in Vancouver`, description: `${service.intro} ${service.short}`, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const index = SERVICES.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const service = SERVICES[index];
  const contact = await getSiteContact();
  const next = SERVICES[(index + 1) % SERVICES.length];
  const guide = getStories().find((s) => s.slug === service.guide);
  const raising = slug === "fundraising-programs";

  return (
    <main>
      <JsonLd
        data={{
          "@type": "Service",
          name: service.title,
          description: service.intro,
          url: `${SITE_URL}/services/${slug}`,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "AdministrativeArea", name: "British Columbia" },
        }}
      />
      <PageHero
        title={service.title}
        lead={service.intro}
        photo={service.photo}
        layout="left"
        above={<Crumbs section="Services" href="/services" title={service.title} path={`/services/${slug}`} />}
      >
        {raising ? (
          <SheetButton sheet="donate" className="btn btn-give mt-8">Donate</SheetButton>
        ) : (
          <Link href="/contact" className="btn btn-solid mt-8">Ask for help</Link>
        )}
      </PageHero>

      <section className="wrap sect grid gap-x-[clamp(2.5rem,8vw,9rem)] gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="lead max-w-[54ch] space-y-6">
          {service.detail.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div>
          <h2 className="display d3 mb-7">What you can expect</h2>
          <LeafList items={service.points} />
          {!raising && (
            <p className="mt-8 border-t border-line pt-6">
              Call <a href={phoneToTel(contact.phone)} className="text-link">{contact.phone}</a> or{" "}
              <Link href="/contact" className="text-link">write to us</Link>, and tell us what you need.
            </p>
          )}
        </div>
      </section>

      {guide && (
        <section className="bg-ground-2" aria-labelledby="guide">
          <div className="wrap py-[clamp(3.5rem,7vw,7rem)]">
            <h2 id="guide" className="soft lead mb-6">Read more about this</h2>
            <StoryLink story={guide} size="feature" flip />
          </div>
        </section>
      )}

      <nav className="wrap pt-[clamp(3rem,5vw,5rem)] pb-[clamp(2rem,5vw,5rem)]" aria-label="More services">
        <Link href={`/services/${next.slug}`} className="group flex flex-wrap items-end justify-between gap-6 ">
          <span>
            <span className="soft block">Next service</span>
            <span className="display d2 mt-1 block"><span className="arc">{next.title}</span></span>
          </span>
          <span className="go pb-3"><Icon name="arrow" size={44} /></span>
        </Link>
      </nav>
    </main>
  );
}
