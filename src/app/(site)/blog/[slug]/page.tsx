import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StoryLink, { storyDate } from "@/components/sections/StoryLink";
import Crumbs from "@/components/ui/Crumbs";
import JsonLd from "@/components/ui/JsonLd";
import Photo from "@/components/ui/Photo";
import SheetButton from "@/components/ui/SheetButton";
import { PHOTOS, photoUrl } from "@/lib/photos";
import { SITE_URL, abs, pageMeta } from "@/lib/site";
import { getStories, getStory } from "@/utils/markdown";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getStories().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getStory((await params).slug);
  if (!story) return {};
  const meta = pageMeta({ title: story.title, description: story.excerpt, path: `/blog/${story.slug}`, type: "article" });
  // A long headline drops the " | OCRSS" ending, which search results would cut off anyway.
  return { ...meta, title: story.title.length > 60 ? { absolute: story.title } : story.title };
}

export default async function StoryPage({ params }: Props) {
  const story = await getStory((await params).slug);
  if (!story) notFound();
  const more = getStories().filter((s) => s.slug !== story.slug).slice(0, 2);
  const path = `/blog/${story.slug}`;

  // An upright photo would lose its faces in the wide arch, so it stands beside the title instead.
  const own = PHOTOS[story.photo];
  const tall = Boolean(own && own.h > own.w);

  return (
    <main>
      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: story.title,
          description: story.excerpt,
          datePublished: story.date,
          image: abs(photoUrl(story.photo)),
          mainEntityOfPage: abs(path),
          author: { "@type": "Organization", name: story.author, url: SITE_URL },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
      <article>
        <header className={`wrap pt-10 ${tall ? "grid items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]" : ""}`}>
          <div className={tall ? "lg:pb-[clamp(2rem,4vw,4rem)]" : "mb-[clamp(2rem,5vw,4.5rem)]"}>
            <Crumbs section="Stories" href="/blog" title={story.title} path={path} />
            <h1 className="display d1 max-w-[18ch] text-[clamp(2.7rem,6.6vw,7rem)]">{story.title}</h1>
            <p className="soft mt-6">{story.author}, <time dateTime={story.date}>{storyDate(story.date)}</time></p>
          </div>
          {tall ? (
            <div className="arch aspect-[4/5] w-full max-w-[30rem] lg:max-w-none"><Photo src={story.photo} priority sizes="(min-width: 1024px) 36vw, 92vw" /></div>
          ) : (
            <div className="arch arch-low aspect-[4/3] sm:aspect-[2.1/1]"><Photo src={story.photo} priority sizes="92vw" /></div>
          )}
        </header>
        <div className="wrap sect grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,42rem)_minmax(0,1fr)]">
          <p className="lead font-semibold lg:col-start-2">{story.excerpt}</p>
          <div className="prose lg:col-start-2" dangerouslySetInnerHTML={{ __html: story.html }} />
          <div className="flex flex-wrap gap-3 border-t border-line pt-8 lg:col-start-2">
            <SheetButton sheet="donate" className="btn btn-give">Support this work</SheetButton>
            <SheetButton sheet="volunteer" className="btn btn-line">Volunteer</SheetButton>
          </div>
        </div>
      </article>
      <section className="wrap border-t border-line pt-[clamp(3rem,6vw,5rem)] pb-[clamp(2rem,5vw,5rem)]" aria-labelledby="more">
        <h2 id="more" className="display d3 mb-10">Read next</h2>
        <div className="grid gap-x-[clamp(2rem,6vw,6rem)] gap-y-12 md:grid-cols-2">
          {more.map((s) => <StoryLink key={s.slug} story={s} />)}
        </div>
      </section>
    </main>
  );
}
