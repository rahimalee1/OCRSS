import type { Metadata } from "next";
import Link from "next/link";
import { getSiteImages } from "@/app/lib/site-images";
import Canopy from "@/components/motion/Canopy";
import Words from "@/components/motion/Words";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import { currentEvents, pastEvents } from "@/content/events";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Events and gatherings for newcomers",
  description: "Community gatherings, training and webinars for refugees, newcomers and the people who support them in Vancouver and British Columbia.",
  path: "/events",
});

export default async function EventsPage() {
  const images = await getSiteImages();
  return (
    <main>
      {/* Half shade, half park: the one opening where the photo runs off the page. */}
      <section className="under-nav on-shade relative grid overflow-clip bg-shade lg:min-h-[min(100svh,58rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="relative z-3 flex flex-col justify-end gap-y-6 px-[clamp(1.25rem,4.6vw,4.5rem)] pt-[calc(var(--nav-h)+clamp(3rem,7vw,7rem))] pb-[clamp(2.5rem,5vw,5rem)] 2xl:pl-[max(4.5rem,calc((100vw-94rem)/2+4.5rem))]">
          <h1 className="display d1 text-[clamp(3.6rem,10vw,10.5rem)]"><Words as="rise" text="Come as you are" /></h1>
          <p className="lead max-w-[44ch]">Gatherings, classes and training we share with our community. Most are hosted by partner organizations, who are named on each one.</p>
        </div>
        <div className="relative h-[min(105vw,36rem)] lg:h-auto" data-anchor>
          <div className="settle lg:absolute lg:inset-0 h-full overflow-hidden">
            <Photo src={images.eventsBanner} alt={images.eventsBanner.startsWith("http") ? "An OCRSS community event" : undefined} priority frame={0.75} sizes="(min-width: 1024px) 47vw, 62vw" />
          </div>
        </div>
        <Canopy variant="page" flip />
      </section>

      <section className="wrap pt-[clamp(3.5rem,6vw,5.5rem)]" aria-labelledby="now">
        <h2 id="now" className="display d3">On now</h2>
        {currentEvents().map((e) => (
          <Link key={e.slug} href={`/events/${e.slug}`} className="flood mt-6 block border-y border-line py-[clamp(1.5rem,3vw,3rem)]">
            <span className="display d1 block text-forest"><span className="arc !block w-fit max-w-full">{e.when}</span></span>
            <span className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-[1fr_1.2fr_1.6fr]">
              <span className="display d4">{e.title}, {e.time}</span>
              <span>{e.place}<br /><span className="soft">Hosted by {e.host}</span></span>
              <span className="soft">{e.summary}</span>
            </span>
          </Link>
        ))}
        <p className="soft mt-5 max-w-[60ch]">
          Planning a gathering, or know of one? <Link href="/contact" className="text-link">Tell us about it</Link> and we will share it here.
        </p>
      </section>

      <section className="wrap pt-[clamp(3.5rem,6vw,5.5rem)] pb-[clamp(3.5rem,7vw,7rem)]" aria-labelledby="past">
        <h2 id="past" className="display d3 mb-6">Past sessions</h2>
        <ul className="border-t border-line">
          {pastEvents().map((e) => (
            <li key={e.slug} data-gather="right">
              <Link href={`/events/${e.slug}`} className="grid gap-x-10 gap-y-1 border-b border-line py-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)_minmax(0,1fr)] md:items-baseline">
                <time dateTime={e.date!} className="soft">{e.when}</time>
                <span className="display d4"><span className="arc">{e.title}</span></span>
                <span className="go justify-between !font-normal"><span className="soft">{e.host}</span><Icon name="arrow" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
