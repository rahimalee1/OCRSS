import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import StoryLink from "@/components/sections/StoryLink";
import { pageMeta } from "@/lib/site";
import { getStories } from "@/utils/markdown";

export const metadata: Metadata = pageMeta({
  title: "Stories and guides for newcomers",
  description: "Guides to housing, immigration, language and sponsorship in British Columbia, and stories from the Oromo community in Vancouver.",
  path: "/blog",
});

export default function BlogPage() {
  const [lead, ...rest] = getStories();
  return (
    <main>
      <PageHero
        title="Stories and guides"
        lead="Plain guides to settling in British Columbia, and news from the Oromo community here."
        photo="portrait"
      />
      <section className="wrap sect" aria-label="All stories">
        <div className="grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-14 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <StoryLink story={lead} size="lead" heading="h2" />
          <div className="grid content-between gap-10">
            {rest.slice(0, 3).map((s) => <StoryLink key={s.slug} story={s} heading="h2" />)}
          </div>
        </div>
        <div className="mt-[clamp(3.5rem,7vw,7rem)] grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-14 border-t border-line pt-[clamp(2.5rem,5vw,5rem)] md:grid-cols-2">
          {rest.slice(3).map((s) => <StoryLink key={s.slug} story={s} heading="h2" />)}
        </div>
      </section>
    </main>
  );
}
