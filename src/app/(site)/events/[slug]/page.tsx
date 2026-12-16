import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mapsUrl } from "@/app/lib/site-contact";
import LeafList from "@/components/sections/LeafList";
import Crumbs from "@/components/ui/Crumbs";
import { EVENTS, currentEvents } from "@/content/events";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EVENTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) return {};
  return pageMeta({ title: event.title, description: `${event.summary} Hosted by ${event.host}. ${event.place}.`, path: `/events/${slug}` });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = EVENTS.find((e) => e.slug === slug);
  if (!event) notFound();
  const current = currentEvents().includes(event);
  const online = event.place.startsWith("Online") || event.place.startsWith("Several");

  const facts: [string, React.ReactNode][] = [
    ["When", `${event.when}, ${event.time}`],
    ["Where", online ? event.place : <a key="map" href={mapsUrl(event.place)} target="_blank" rel="noopener noreferrer" className="text-link">{event.place}</a>],
    ["Host", event.host],
    ["Topic", event.topic],
  ];

  return (
    <main className="wrap pt-10 pb-[clamp(3rem,7vw,7rem)]">
      <Crumbs section="Events" href="/events" title={event.title} path={`/events/${slug}`} />
      <h1 className="display d1 max-w-[16ch] text-[clamp(3rem,7.6vw,8rem)]">{event.title}</h1>
      <p className="lead mt-6 max-w-[50ch]">{event.summary}</p>
      {!current && <p className="mt-5 inline-block rounded-full bg-ground-2 px-4 py-2 font-medium">This event has ended.</p>}

      <div className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-x-[clamp(2.5rem,8vw,9rem)] gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)]">
        <dl className="self-start border-t border-line">
          {facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-4">
              <dt className="soft">{k}</dt>
              <dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="lead max-w-[56ch] space-y-6">
          {event.detail.map((p) => <p key={p}>{p}</p>)}
          {event.points && <LeafList items={event.points} />}
          <p className="small soft">
            This event is run by {event.host}. Please check the details with them before you go.
            {current && <> Questions? <Link href="/contact" className="text-link">Ask us</Link>, and we will help you get there.</>}
          </p>
        </div>
      </div>
    </main>
  );
}
