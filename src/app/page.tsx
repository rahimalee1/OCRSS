import type { Metadata } from "next";
import Link from "next/link";
import { getSiteImages } from "@/app/lib/site-images";
import Canopy from "@/components/motion/Canopy";
import CountUp from "@/components/motion/CountUp";
import Words from "@/components/motion/Words";
import GiveCanopy from "@/components/sections/GiveCanopy";
import ServiceIndex from "@/components/sections/ServiceIndex";
import StoryLink from "@/components/sections/StoryLink";
import Icon from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import Photo from "@/components/ui/Photo";
import SheetButton from "@/components/ui/SheetButton";
import { currentEvents } from "@/content/events";
import { FACTS, VOICES } from "@/content/services";
import { ORG_NAME, ORG_SHORT, SITE_URL, pageMeta } from "@/lib/site";
import { getStories } from "@/utils/markdown";

const meta = pageMeta({
  title: `${ORG_SHORT} | ${ORG_NAME}, Vancouver`,
  description:
    "A Vancouver non-profit helping Oromo refugees, immigrants and other newcomers in BC with housing, language, orientation and gatherings.",
  path: "/",
});
export const metadata: Metadata = { ...meta, title: { absolute: meta.title } };

export default async function Home() {
  const images = await getSiteImages();
  const [founder, family, volunteer] = VOICES;
  const [next] = currentEvents();
  const stories = getStories().slice(0, 3);

  return (
    <main>
      <JsonLd data={{ "@type": "WebSite", url: SITE_URL, name: ORG_SHORT, alternateName: ORG_NAME, publisher: { "@id": `${SITE_URL}/#organization` } }} />

      <section className="hero under-nav pad-nav">
        <div className="wrap">
          <div className="hero-copy">
            <h1 className="display d1"><Words as="rise" text="Everyone has a place under the Odaa." /></h1>
            <p className="lead mt-7 max-w-[46ch]">
              The Odaa is the great tree where Oromo people gather. We are the Oromo Cultural Resettlement Services
              Society, and in Vancouver we help Oromo refugees, immigrants and other newcomers find a home, a language
              and a community.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <SheetButton sheet="donate" className="btn btn-give">Donate</SheetButton>
              <Link href="/services" className="btn btn-line">Find support</Link>
            </div>
          </div>
          <div className="hero-arch arch settle">
            <Photo src={images.homeHero} priority sizes="(min-width: 1024px) 40vw, 62vw" />
          </div>
        </div>
        <Canopy variant="hero" />
      </section>

      <section className="statement drift on-shade" aria-label="About the Odaa">
        <Photo src="canopy" alt="" sizes="70vw" />
        <div className="dapple" aria-hidden="true" />
        <div className="wrap sect">
          <p className="display d3 max-w-[24ch] !leading-[1.04] sm:max-w-[30ch] lg:text-[clamp(2.4rem,4.4vw,4.6rem)] lit-text">
            <Words as="lit" text="The Odaa is the great sycamore where Oromo people have met for generations to talk, settle matters and celebrate. We keep that shade open in British Columbia." />
          </p>
          <div className="mt-[clamp(3rem,7vw,6rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-10">
            <dl className="grid grid-cols-[auto_auto_auto] gap-x-[clamp(1.4rem,5vw,5rem)] max-sm:w-full max-sm:justify-between" data-gather="left">
              {FACTS.map(([n, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="font-medium">{label}</dt>
                  <dd className="display d2 text-marigold"><CountUp value={n} /></dd>
                </div>
              ))}
            </dl>
            <Link href="/about" className="btn btn-line" data-gather="right">Who we are</Link>
          </div>
        </div>
      </section>

      <section className="sect wrap" aria-labelledby="services-title">
        <h2 id="services-title" className="display d2 mb-[clamp(2rem,5vw,4.5rem)] max-w-[14ch]" data-gather>What we can do together</h2>
        <ServiceIndex />
      </section>

      <GiveCanopy photo={images.donateBanner} />

      {next && (
        <section className="sect wrap" aria-labelledby="events-title">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="events-title" className="display d3">Where people are gathering</h2>
            <Link href="/events" className="go">All events <Icon name="arrow" /></Link>
          </div>
          <Link href={`/events/${next.slug}`} className="flood mt-8 block border-y border-line py-[clamp(1.5rem,3vw,3rem)]" data-gather="right">
            <span className="display d1 block text-forest"><span className="arc !block w-fit max-w-full">{next.when}</span></span>
            <span className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-[1fr_1.2fr_1.6fr]">
              <span className="display d4">{next.title}, {next.time}</span>
              <span>{next.place}<br /><span className="soft">Hosted by {next.host}</span></span>
              <span className="soft">{next.summary}</span>
            </span>
          </Link>
        </section>
      )}

      {/* Three people under an arch, as in the logo. They stand on the ground line of the next section. */}
      <section className="wrap pt-[clamp(2rem,4vw,4rem)]" aria-labelledby="voices-title">
        <h2 id="voices-title" className="display d2 mb-[clamp(2.5rem,5vw,4.5rem)] max-w-[14ch]" data-gather>People who found the shade</h2>
        <div className="ground-line grid items-end gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.75fr)_minmax(0,1fr)]">
          {([
            [founder, "bg-leaf-light px-7 pt-32 pb-9 lg:pt-28 lg:px-8", "text-[1.0625rem]"],
            [family, "on-shade bg-forest px-7 pt-36 pb-12 max-lg:order-first sm:px-16 lg:px-[clamp(3rem,6.4vw,6.5rem)] lg:pt-[clamp(8rem,11.5vw,12rem)] lg:pb-16", "display text-[clamp(1.75rem,2.6vw,2.8rem)] !leading-[1.04]"],
            [volunteer, "bg-marigold px-7 pt-32 pb-9 lg:pt-28 lg:px-8", "text-[1.0625rem]"],
          ] as const).map(([v, box, text], i) => (
            <figure key={v.name} className={`voice ${box}`} data-gather="rise" style={{ "--d": `${[160, 0, 300][i]}ms` } as React.CSSProperties}>
              <blockquote className={text}>{v.quote}</blockquote>
              <figcaption className="mt-5 leading-snug"><strong className="block">{v.name}</strong>{v.role}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2" aria-label="Take part">
        <div className="relative min-h-[110vw] sm:min-h-[70vw] lg:min-h-[46rem]">
          <div className="drift absolute inset-0 overflow-hidden"><Photo src={images.volunteerBg} sizes="(min-width: 1024px) 50vw, 100vw" /></div>
        </div>
        <div className="flex flex-col justify-center gap-14 bg-ground-2 px-[clamp(1.25rem,6vw,6.5rem)] py-[clamp(4rem,8vw,7rem)]">
          <div data-gather="right">
            <h2 className="display d2">Lend a hand</h2>
            <p className="lead soft mt-4 max-w-[38ch]">
              Help a family settle in, mentor a young person or set the table for a gathering. You choose the days and
              the kind of work.
            </p>
            <SheetButton sheet="volunteer" className="btn btn-solid mt-6">Become a volunteer</SheetButton>
          </div>
          <div className="border-t border-[#a9bd92] pt-12" data-gather="right">
            <h2 className="display d3">Take a seat as a member</h2>
            <p className="soft mt-3 max-w-[42ch]">
              Members stand with Oromo refugees, immigrants and newcomers, and help build the community around them.
            </p>
            <SheetButton sheet="member" className="btn btn-line mt-6">Become a member</SheetButton>
          </div>
        </div>
      </section>

      <section className="wrap sect" aria-labelledby="stories-title">
        <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-wrap items-end justify-between gap-6">
          <h2 id="stories-title" className="display d2">Stories and guides</h2>
          <Link href="/blog" className="go">All stories <Icon name="arrow" /></Link>
        </div>
        <StoryLink story={stories[0]} size="feature" />
        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 md:grid-cols-2">
          {stories.slice(1).map((s) => <StoryLink key={s.slug} story={s} />)}
        </div>
      </section>
    </main>
  );
}
