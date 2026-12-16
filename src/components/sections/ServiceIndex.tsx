"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LEAF_PATH } from "@/components/brand/leaf";
import Photo from "@/components/ui/Photo";
import { SERVICES } from "@/content/services";

/** The seven services as a list. One arch window beside it shows the service you are on. */
export default function ServiceIndex() {
  const [[active, previous], setShown] = useState<[number, number]>([0, -1]);
  const show = (i: number) => setShown(([now, before]) => (i === now ? [now, before] : [i, now]));

  const list = useRef<HTMLUListElement>(null);

  // While scrolling, the window follows whichever row is passing the middle of the screen.
  useEffect(() => {
    const rows = [...(list.current?.children ?? [])];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(rows.indexOf(e.target))),
      { rootMargin: "-48% 0px -48% 0px" }
    );
    rows.forEach((row) => io.observe(row));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-x-[clamp(2rem,6vw,6rem)] lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
      <ul ref={list}>
        {SERVICES.map((s, i) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="index-row"
              data-active={i === active}
              onPointerEnter={() => show(i)}
              onFocus={() => show(i)}
            >
              <svg viewBox="0 0 100 44" className="leafmark" aria-hidden="true"><path d={LEAF_PATH} fill="currentColor" /></svg>
              <span className="name min-w-0">
                <span className="display d3 block">{s.title}</span>
                <span className="soft mt-1.5 block max-w-[46ch]">{s.short}</span>
              </span>
              <span className="arch w-18 shrink-0 self-center sm:w-24 lg:hidden">
                <span className="block aspect-[4/5]"><Photo src={s.photo} alt="" sizes="96px" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(var(--nav-h)+2rem)]">
          <div className="arch aspect-[4/5.2] max-h-[calc(100svh-var(--nav-h)-4rem)] w-full">
            {SERVICES.map((s, i) => (
              <div key={s.slug} className="window-img" data-active={i === active} data-prev={i === previous}>
                <Photo src={s.photo} alt="" frame={0.77} sizes="(min-width: 1024px) 34vw, 96px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
