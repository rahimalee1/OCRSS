import Link from "next/link";
import Photo from "@/components/ui/Photo";
import type { Story } from "@/utils/markdown";

export const storyDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function StoryLink({ story, size = "small", heading: Heading = "h3" }: { story: Story; size?: "lead" | "small"; heading?: "h2" | "h3" }) {
  const lead = size === "lead";
  return (
    <article data-gather={lead ? "left" : "right"}>
      <Link href={`/blog/${story.slug}`} className={lead ? "block" : "grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] items-center gap-6"}>
        <div className={`arch ${lead ? "arch-low aspect-[3/2]" : "aspect-[4/5]"}`}>
          <Photo src={story.photo} alt="" sizes={lead ? "(min-width: 1024px) 55vw, 92vw" : "(min-width: 1024px) 18vw, 42vw"} />
        </div>
        <div className={lead ? "mt-6" : ""}>
          <p className="small soft"><time dateTime={story.date}>{storyDate(story.date)}</time></p>
          <Heading className={`display mt-1 ${lead ? "d3 max-w-[22ch]" : "d4"}`}><span className="arc">{story.title}</span></Heading>
          {lead && <p className="soft mt-3 max-w-[54ch]">{story.excerpt}</p>}
        </div>
      </Link>
    </article>
  );
}
