import type { Metadata } from "next";
import Link from "next/link";
import { getSiteImages } from "@/app/lib/site-images";
import PageHero from "@/components/sections/PageHero";
import Photo from "@/components/ui/Photo";
import SheetButton from "@/components/ui/SheetButton";
import { FACTS, PURPOSES } from "@/content/services";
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
      <PageHero
        title="People first, then paperwork"
        lead="We are a society of neighbours in Vancouver. We help refugees, immigrants and newcomers settle, study, find work and feel at home."
        photo={images.aboutBanner}
        alt="Members of the OCRSS community"
      />

      <section className="wrap sect grid items-center gap-x-[clamp(2.5rem,7vw,8rem)] gap-y-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" aria-labelledby="who">
        <div className="arch aspect-[4/5.4]" data-gather="left">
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
          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-7">
            {FACTS.map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="soft">{label}</dt>
                <dd className="display d3">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ground-2" aria-labelledby="purposes">
        <div className="wrap sect grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
            <h2 id="purposes" className="display d2">What we promised to do</h2>
            <p className="soft mt-5 max-w-[34ch]">
              These are the purposes written into our constitution, in short. Everything we run answers to one of them.
            </p>
          </div>
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {PURPOSES.map(([title, text]) => (
              <div key={title} className="border-t border-[#a9bd92] py-6" data-gather>
                <dt className="display d4">{title}</dt>
                <dd className="soft mt-2">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="statement on-shade" aria-labelledby="join">
        <Photo src={images.aboutCtaBg} alt="" />
        <div className="wrap sect text-center">
          <h2 id="join" className="display d2 mx-auto max-w-[16ch]">Come and stand with us</h2>
          <p className="lead soft mx-auto mt-5 max-w-[46ch]">Give your time, make a gift, or tell us what you need. Each one makes the shade wider.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <SheetButton sheet="donate" className="btn btn-give">Donate</SheetButton>
            <Link href="/contact" className="btn btn-line">Talk to us</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
