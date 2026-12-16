"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSheet } from "@/app/context/donationContext";
import { LEAF_PATH } from "@/components/brand/leaf";
import { MARK_DARK, MARK_LIGHT } from "@/components/brand/paths";
import { leafBurst } from "@/components/motion/leafBurst";
import Photo from "@/components/ui/Photo";

const AMOUNTS = ["10", "50", "100"];
const CX = 400;
const CY = 560;
const TONES = ["#a9d46a", "#8cc04a", "#6fa636", "#c9e69a", "#a9d46a", "#8cc04a", "#f5a81c"];

/** Radius and number of leaves for each arch, from the inside out. */
const RINGS = [[288, 40], [334, 46], [380, 52], [426, 58]];

interface Leaf { x: number; y: number; a: number; s: number; tone: string; rank: number }

/** Leaves on four arches over the three figures, ordered from both feet up to the crown. */
function arches(): Leaf[] {
  const out: Leaf[] = [];
  RINGS.forEach(([radius, count], ring) => {
    for (let i = 0; i < count; i++) {
      const p = (i + 0.5) / count;
      const angle = Math.PI * (1.02 - p * 1.04);
      const wobble = (((i * 37 + ring * 17) % 11) - 5) / 5;
      const r = radius + wobble * 9;
      const left = p < 0.5;
      // Each leaf follows the curve of the arch up to the crown, opening a little to one side.
      const tangent = left ? -angle + Math.PI / 2 : -angle - Math.PI / 2;
      const open = (i % 2 ? 0.62 : -0.5) * (left ? 1 : -1);
      out.push({
        x: CX + Math.cos(angle) * r,
        y: CY - Math.sin(angle) * r * 0.98,
        a: ((tangent + open) * 180) / Math.PI,
        s: 0.4 + ((i * 13 + ring * 7) % 9) / 48,
        tone: TONES[(i * 5 + ring * 3) % TONES.length],
        rank: ring + (1 - Math.abs(p - 0.5) * 2),
      });
    }
  });
  return out.sort((a, b) => a.rank - b.rank);
}

/** $10 closes the first arch, $25 the second, $50 the third and $100 the last. */
function leavesFor(amount: number) {
  const steps = [0, 10, 25, 50, 100];
  let total = 0;
  for (let i = 0; i < RINGS.length; i++) {
    const part = (amount - steps[i]) / (steps[i + 1] - steps[i]);
    if (part > 0) total += RINGS[i][1] * Math.min(1, part);
  }
  return Math.round(total);
}

export default function GiveCanopy({ photo }: { photo: string }) {
  const { open } = useSheet();
  const [choice, setChoice] = useState("50");
  const [custom, setCustom] = useState("");
  const leaves = useMemo(arches, []);
  const amount = choice === "other" ? custom : choice;
  // The tree is bare until the visitor reaches it, then grows to the chosen amount.
  const [reached, setReached] = useState(true);
  const drawing = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = drawing.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    setReached(false);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setReached(true);
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const shown = reached ? leavesFor(Number(amount)) : 0;

  return (
    <section className="on-shade relative isolate overflow-clip bg-shade" aria-labelledby="give-title">
      <div className="absolute inset-0 -z-10 opacity-25 mix-blend-luminosity"><Photo src={photo} alt="" sizes="45vw" /></div>
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-shade via-shade/85 to-shade/55" />
      <div className="wrap sect grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:grid-rows-[1fr_1fr]">
        <div className="lg:self-end">
          <h2 id="give-title" className="display d2">Grow the canopy</h2>
          <p className="lead soft mt-5 max-w-[34ch]">
            Choose an amount and watch the shade fill in. Every gift supports settlement help, classes and community
            gatherings in British Columbia.
          </p>
        </div>
        {/* On a phone the drawing sits between the words and the buttons, so every choice is seen to grow it. */}
        <div className="lg:col-start-1">
          <fieldset>
            <legend className="field-label mb-3">Amount in Canadian dollars</legend>
            <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {[...AMOUNTS, "other"].map((v) => (
                <label key={v} className="amount relative">
                  <input type="radio" name="canopy-amount" value={v} checked={choice === v} onChange={(e) => {
                    setChoice(v);
                    leafBurst(e.currentTarget.closest("label")!, v === "100" ? 22 : 12);
                  }} className="sr-only" />
                  <span className="display d4">{v === "other" ? "Other" : `$${v}`}</span>
                </label>
              ))}
            </div>
            {choice === "other" && (
              <label className="field mt-5 max-w-xs">
                <span className="field-label">Your amount</span>
                <input type="number" inputMode="decimal" min={1} step="any" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="25" className="input" />
              </label>
            )}
          </fieldset>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" aria-haspopup="dialog" className="btn btn-give" onClick={() => open("donate", amount)}>
              Give{amount ? ` $${amount}` : ""}
            </button>
            <p className="small soft max-w-[30ch]">Payment is handled by Stripe. We never see your card.</p>
          </div>
        </div>
        <svg ref={drawing} viewBox="-70 90 940 500" className="h-auto w-full max-lg:row-start-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:-mr-[4%] lg:w-[104%] lg:self-center" aria-hidden="true">
          <g fill="none" stroke="#f1f6e8" strokeOpacity="0.16" strokeWidth="2">
            {RINGS.map(([r]) => (
              <path key={r} d={`M${CX - r} ${CY}A${r} ${r * 0.98} 0 0 1 ${CX + r} ${CY}`} />
            ))}
          </g>
          {leaves.map((leaf, i) => (
            <g key={i} transform={`translate(${leaf.x.toFixed(1)} ${leaf.y.toFixed(1)}) rotate(${leaf.a.toFixed(1)}) scale(${leaf.s.toFixed(2)})`}>
              <path d={LEAF_PATH} transform="translate(0 -22)" fill={leaf.tone} className="give-leaf" data-on={i < shown} style={{ "--i": i % 60 } as React.CSSProperties} />
            </g>
          ))}
          {/* The three figures from the logo, standing at the foot of the arch. */}
          <g transform="translate(400 572) scale(0.98) translate(-646 -440)">
            {/* A new key restarts the cheer each time the amount changes. */}
            <path key={`l${choice}`} className="cheer [--s:0.12s]" d={MARK_LIGHT} fill="#a9d46a" fillRule="evenodd" />
            <path key={`d${choice}`} className="cheer" d={MARK_DARK} fill="#f1f6e8" fillRule="evenodd" />
          </g>
        </svg>
      </div>
    </section>
  );
}
