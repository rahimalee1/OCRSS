import Link from "next/link";
import Photo from "@/components/ui/Photo";
import type { Story } from "@/utils/markdown";

export const storyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

const SHAPES = { wide: "arch-low aspect-[3/2]", tall: "aspect-[4/4.9]" };

/**
 * "feature": a large photo with the words beside it. "card": the photo stands above the words.
 * "small": both side by side in one column.
 */
export default function StoryLink({ story, size = "small", shape = "tall", heading: Heading = "h3", flip, priority }: {
  story: Story; size?: "feature" | "card" | "small"; shape?: "wide" | "tall"; heading?: "h2" | "h3"; flip?: boolean; priority?: boolean;
}) {
  const feature = size === "feature";
  const layout = feature
    ? `grid items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-6 ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"}`
    : size === "card" ? "block" : "grid grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] items-center gap-6 lg:gap-9";
  const sizes = feature ? "(min-width: 1024px) 58vw, 92vw" : size === "small" ? "(min-width: 1024px) 22vw, 44vw" : shape === "wide" ? "(min-width: 768px) 54vw, 92vw" : "(min-width: 768px) 38vw, 92vw";
  return (
    <article data-gather={priority ? undefined : size === "small" ? "right" : "left"}>
      <Link href={`/blog/${story.slug}`} className={layout}>
        <div className={`arch ${SHAPES[feature ? "wide" : shape]} ${size === "small" ? "" : priority ? "settle" : "drift"} ${flip ? "lg:order-last" : ""}`}>
          <Photo src={story.photo} alt="" frame={size === "card" && shape === "tall" ? 0.82 : undefined} priority={priority} sizes={sizes} />
        </div>
        <div className={size === "card" ? "mt-6" : feature ? "lg:pb-4" : ""}>
          <p className="small soft">{story.topic}</p>
          <Heading className={`arch-title display mt-1.5 text-balance ${feature ? "text-[clamp(2rem,3.7vw,3.9rem)] !leading-[0.96]" : shape === "wide" || size === "card" ? "d3 max-w-[20ch]" : "text-[clamp(1.4rem,2.3vw,2.3rem)] !leading-[1.02]"}`}>
            {story.title}
          </Heading>
          {size !== "small" && <p className="soft mt-3 max-w-[52ch]">{story.excerpt}</p>}
        </div>
      </Link>
    </article>
  );
}
