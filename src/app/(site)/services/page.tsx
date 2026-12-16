import type { Metadata } from "next";
import Link from "next/link";
import { getSiteImages } from "@/app/lib/site-images";
import Canopy from "@/components/motion/Canopy";
import Words from "@/components/motion/Words";
import Photo from "@/components/ui/Photo";
import SheetButton from "@/components/ui/SheetButton";
import { SERVICES } from "@/content/services";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Settlement services in Vancouver",
  description:
    "Help for refugees and newcomers in Vancouver and BC: housing, orientation, interpretation and translation, English classes, Oromo culture, and refugee sponsorship.",
  path: "/services",
});

/** Seven arches on a shifting baseline, so the page reads as a colonnade and not a card grid. */
const PLACES = [
  "md:col-span-5", "md:col-span-4 md:mt-32", "md:col-span-3 md:mt-12",
  "md:col-span-4 md:mt-10", "md:col-span-5", "md:col-span-3 md:mt-36",
  "md:col-span-12",
];

export default async function ServicesPage() {
  const images = await getSiteImages();
  return (
    <main>
      <section className="under-nav pad-nav relative overflow-clip">
        <div className="wrap grid items-end gap-x-[clamp(2rem,4vw,4rem)] gap-y-16 pt-8 lg:min-h-[min(calc(100svh-var(--nav-h)),56rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:pt-16">
          <div className="relative z-3 lg:pb-[clamp(3rem,6vw,6rem)]">
            <h1 className="display d1 text-[clamp(3.2rem,8vw,8.4rem)]"><Words as="rise" text="Tell us where you are. We start there." /></h1>
            <p className="lead mt-6 max-w-[42ch]">Our services are for Oromo refugees and immigrants, and for newcomers of every background in British Columbia.</p>
            <Link href="/contact" className="btn btn-solid mt-8">Ask for help</Link>
          </div>
          {/* Three arches standing on one ground line, the society's own banner in the middle. */}
          <div className="grid h-[min(105vw,34rem)] grid-cols-[1fr_1.35fr_1fr] items-end gap-3 sm:gap-5 lg:h-[min(76svh,44rem)]">
            <div className="arch settle h-[62%] [--s:0.12s]"><Photo src="coffee" frame={0.4} priority sizes="(min-width: 1024px) 13vw, 40vw" focus="66% 50%" /></div>
            <div className="arch settle h-full" data-anchor><Photo src={images.servicesBanner} alt={images.servicesBanner.startsWith("http") ? "OCRSS services" : undefined} priority sizes="(min-width: 1024px) 40vw, 62vw" /></div>
            <div className="arch settle h-[74%] [--s:0.24s]"><Photo src="table" priority sizes="(min-width: 1024px) 16vw, 28vw" /></div>
          </div>
        </div>
        <Canopy variant="page" />
      </section>

      <section className="wrap sect" aria-label="All services">
        <ul className="grid gap-x-[clamp(1.5rem,3.5vw,3.5rem)] gap-y-9 md:grid-cols-12 md:gap-y-20">
          {SERVICES.map((s, i) => {
            // The last service lies down across the full width and closes the colonnade.
            const wide = i === SERVICES.length - 1;
            return (
              <li key={s.slug} className={PLACES[i]} data-gather={i % 2 ? "right" : "left"}>
                <Link href={`/services/${s.slug}`} className={wide ? "grid items-end gap-x-[clamp(2rem,5vw,5rem)] md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : i ? "block max-md:grid max-md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] max-md:items-center max-md:gap-5" : "block"}>
                  <div className={wide ? "arch arch-low aspect-[4/3] md:aspect-[1.6/1]" : "arch aspect-[4/4.7]"}>
                    <Photo src={s.photo} alt="" frame={wide ? 1.6 : 0.85} sizes={wide ? "(min-width: 768px) 58vw, 92vw" : i ? "(min-width: 768px) 38vw, 40vw" : "(min-width: 768px) 38vw, 92vw"} focus={wide ? "50% 60%" : undefined} />
                  </div>
                  <div className={wide ? "md:pb-6" : ""}>
                    <h2 className={`arch-title display d3 mt-5 ${wide ? "" : "max-w-[13ch]"}`}>{s.title}</h2>
                    <p className="soft mt-1 max-w-[38ch]">{s.short}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap pb-[clamp(3rem,7vw,7rem)]" aria-labelledby="not-sure">
        <div className="grid items-end gap-8 border-t border-line pt-12 md:grid-cols-[1.6fr_1fr]">
          <h2 id="not-sure" className="display d2 max-w-[16ch]">Not sure which one you need?</h2>
          <div>
            <p className="lead soft max-w-[36ch]">Call, write or come by. We will listen first and point you to the right person.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-solid">Contact us</Link>
              <SheetButton sheet="volunteer" className="btn btn-line">Offer to help</SheetButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
