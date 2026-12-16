import type { Metadata } from "next";
import Link from "next/link";
import { getSiteImages } from "@/app/lib/site-images";
import Canopy from "@/components/motion/Canopy";
import CountUp from "@/components/motion/CountUp";
import Words from "@/components/motion/Words";
import Photo from "@/components/ui/Photo";
import { FACTS, PROMISES } from "@/content/services";
import { INCORPORATION_NO, pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About the society",
  description:
    "OCRSS is a non-profit society in Vancouver, founded in 2024, that helps Oromo refugees, immigrants and other newcomers settle, learn and take part in British Columbia.",
  path: "/about",
});

export default async function AboutPage() {
  const images = await getSiteImages();
  return (
    <main>
      {/* The title stands on both sides of the arch, the way people stand on both sides of a tree. */}
      <section className="under-nav pad-nav relative overflow-clip">
        <div className="wrap grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-8 pt-8 lg:min-h-[max(40rem,calc(100svh-var(--nav-h)))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)] lg:grid-rows-[1fr_auto] lg:pt-[clamp(2.5rem,7vh,5rem)]">
          <h1 className="display d1 z-3 text-[clamp(3rem,13.4vw,6rem)] lg:pointer-events-none lg:text-[clamp(4rem,6.7vw,7.2rem)] lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:grid lg:grid-cols-subgrid">
            <span className="block lg:col-start-1"><Words as="rise" text="People first," /> </span>
            <span className="block lg:col-start-3 lg:self-end lg:pb-[clamp(2.5rem,5vw,5rem)]"><Words as="rise" text="then paperwork" from={2} /></span>
          </h1>
          <div className="arch settle z-1 mx-auto h-[min(118vw,36rem)] w-full max-w-[30rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-auto lg:min-h-full lg:max-w-none">
            <div className="lg:absolute lg:inset-0 h-full">
              <Photo src={images.aboutBanner} alt="Members of the OCRSS community" priority focus={images.aboutBanner.startsWith("http") ? "50% 78%" : undefined} sizes="(min-width: 1024px) 38vw, 62vw" />
            </div>
          </div>
          <p className="lead z-3 max-w-[34ch] lg:col-start-1 lg:row-start-2 lg:pb-[clamp(2.5rem,5vw,5rem)]">
            We are a society of neighbours in Vancouver. We help refugees, immigrants and newcomers settle, study, find
            work and feel at home.
          </p>
        </div>
        <Canopy variant="centre" />
      </section>

      <section className="wrap sect grid items-center gap-x-[clamp(2.5rem,7vw,8rem)] gap-y-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" aria-labelledby="who">
        <div className="arch drift aspect-[4/5.2]" data-gather="left">
          <Photo src={images.aboutUs} alt={images.aboutUs.startsWith("http") ? "OCRSS community members" : undefined} sizes="(min-width: 768px) 36vw, 62vw" />
        </div>
        <div data-gather="right">
          <h2 id="who" className="display d2">Who we are</h2>
          <div className="lead mt-6 max-w-[52ch] space-y-5">
            <p>
              The Oromo Cultural Resettlement Services Society, OCRSS for short, was founded in 2024. It is a non-profit
              incorporated in British Columbia, number {INCORPORATION_NO}.
            </p>
            <p>
              We began with the Oromo community, and our door is open to people of every background. We work with
              associations, community organizations and settlement agencies, so that when we cannot help with something,
              we know who can.
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-[auto_auto_auto] justify-between gap-x-5 border-t sm:justify-start sm:gap-x-14 border-line pt-7">
            {FACTS.map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="soft">{label}</dt>
                <dd className="display d2 text-forest"><CountUp value={n} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ground-2" aria-labelledby="purposes">
        <div className="wrap sect">
          <div className="grid items-end gap-x-[clamp(2rem,6vw,7rem)] gap-y-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <h2 id="purposes" className="display d2">What we promised to do</h2>
            <p className="lead soft max-w-[38ch] lg:pb-2">
              These are the purposes written into our constitution, in short. Everything we run answers to one of them.
            </p>
          </div>
          <div className="mt-[clamp(2.5rem,5vw,4.5rem)]">
            {PROMISES.map(({ theme, items }) => (
              <section key={theme} className="grid gap-x-[clamp(2rem,4vw,4rem)] gap-y-5 border-t-2 border-forest pt-5 pb-[clamp(2.5rem,4.5vw,4.5rem)] last:pb-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]" data-gather>
                <h3 className="display d3 max-w-[10ch] text-forest">{theme}</h3>
                <dl className="grid gap-x-[clamp(1.5rem,2.5vw,2.5rem)] gap-y-6 sm:grid-cols-3">
                  {items.map(([title, text]) => (
                    <div key={title}>
                      <dt className="font-semibold">{title}</dt>
                      <dd className="soft mt-1.5 text-[1rem] leading-normal">{text}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="statement meets-footer drift on-shade" aria-labelledby="join">
        <Photo src={images.aboutCtaBg} alt="" />
        <div className="dapple" aria-hidden="true" />
        <div className="wrap sect text-center">
          <h2 id="join" className="display d2 mx-auto max-w-[16ch]">Come and stand with us</h2>
          <p className="lead soft mx-auto mt-5 max-w-[46ch]">Give your time, make a gift, or tell us what you need. Each one makes the shade wider.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn btn-line">Talk to us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
