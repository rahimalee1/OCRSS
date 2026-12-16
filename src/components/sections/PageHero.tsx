import type { ReactNode } from "react";
import Canopy from "@/components/motion/Canopy";
import Words from "@/components/motion/Words";
import Photo from "@/components/ui/Photo";

/**
 * Opening of an inner page: a title and an arch window under the canopy.
 * "right" and "left" place the window beside the title; "wide" lays it across the page below.
 */
export default function PageHero({ title, lead, photo, alt, above, children, layout = "right", bare }: {
  title: string; lead?: string; photo: string; alt?: string; above?: ReactNode; children?: ReactNode;
  layout?: "right" | "left" | "wide"; bare?: boolean;
}) {
  const heading = (
    <>
      {above}
      <h1 className="display d1 text-[clamp(3.2rem,8.6vw,9rem)]"><Words as="rise" text={title} /></h1>
      {lead && <p className="lead mt-6 max-w-[46ch]">{lead}</p>}
    </>
  );

  if (layout === "wide")
    return (
      <section>
        <div className="wrap grid items-end gap-x-[clamp(2rem,6vw,7rem)] gap-y-6 pt-8 lg:grid-cols-2 lg:pt-[clamp(3rem,6vw,6rem)]">
          <div>{heading}</div>
          <div>{children}</div>
        </div>
        <div className="relative overflow-clip pt-[clamp(4rem,8vw,7.5rem)]">
          <div className="wrap">
            <div className="arch arch-low aspect-[4/3] sm:aspect-[2.3/1]"><Photo src={photo} alt={alt} priority sizes="92vw" /></div>
          </div>
          <Canopy variant="wide" />
        </div>
      </section>
    );

  const left = layout === "left";
  return (
    <section className="under-nav pad-nav relative overflow-clip">
      <div className={`wrap grid items-end gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-8 lg:pt-10 ${left ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]" : "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"}`}>
        <div className="relative z-3 pb-2 lg:pb-[clamp(2.5rem,5vw,5rem)]">
          {heading}
          {children}
        </div>
        <div className={`arch settle relative z-1 mx-auto h-[min(108vw,34rem)] w-full max-w-[30rem] lg:mx-0 lg:h-[min(72svh,42rem)] lg:max-w-none ${left ? "lg:order-first" : ""}`}>
          <Photo src={photo} alt={alt} priority frame={0.77} sizes={`(min-width: 1024px) 36vw, ${bare ? 48 : 62}vw`} />
        </div>
      </div>
      <Canopy variant="page" flip={left} bare={bare} />
    </section>
  );
}
