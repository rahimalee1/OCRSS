import type { Metadata } from "next";
import Canopy from "@/components/motion/Canopy";
import Words from "@/components/motion/Words";
import StoryLink from "@/components/sections/StoryLink";
import { pageMeta } from "@/lib/site";
import { getStories } from "@/utils/markdown";

export const metadata: Metadata = pageMeta({
  title: "Stories and guides for newcomers",
  description: "Guides to housing, immigration, language and sponsorship in British Columbia, and stories from the Oromo community in Vancouver.",
  path: "/blog",
});

/** Two wide and five tall windows on a shifting baseline, so the page never settles into a card grid. */
const PLACES: [string, "wide" | "tall"][] = [
  ["md:col-span-7 md:self-end", "wide"], ["md:col-span-5", "tall"],
  ["md:col-span-4", "tall"], ["md:col-span-4 md:mt-20", "tall"], ["md:col-span-4 md:mt-8", "tall"],
  ["md:col-span-5", "tall"], ["md:col-span-7 md:self-end", "wide"],
];

export default function BlogPage() {
  const [lead, ...rest] = getStories();
  return (
    <main>
      {/* A front page: the masthead runs the full width and the lead story follows straight after. */}
      <section className="under-nav pad-nav relative overflow-clip">
        <div className="wrap pt-10 lg:pt-14">
          <div className="relative z-3">
            <h1 className="display d1 text-[clamp(3.6rem,12.6vw,12.4rem)] lg:whitespace-nowrap"><Words as="rise" text="Stories and guides" /></h1>
            <p className="lead mt-5 max-w-[46ch]">Plain guides to settling in British Columbia, and news from the Oromo community here.</p>
          </div>
          <div className="mt-[clamp(3.5rem,5vw,5rem)]"><StoryLink story={lead} size="feature" heading="h2" priority /></div>
        </div>
        <Canopy variant="masthead" />
      </section>
      <section className="wrap sect grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-14 md:grid-cols-12 md:gap-y-24" aria-label="More stories">
        {rest.map((s, i) => {
          const [place, shape] = PLACES[i % PLACES.length];
          return <div key={s.slug} className={place}><StoryLink story={s} size="card" shape={shape} heading="h2" /></div>;
        })}
      </section>
    </main>
  );
}
