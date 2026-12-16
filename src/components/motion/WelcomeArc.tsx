"use client";

import { useEffect, useRef } from "react";

/** "Welcome" in Afaan Oromo first, then in other languages heard in Vancouver. */
const WORDS = ["Baga nagaan dhuftan", "Welcome", "Soo dhawow", "Bienvenue", "Karibu", "Hoş geldiniz", "Bienvenidos", "Maligayang pagdating"];
const LINE = WORDS.join("  ·  ") + "  ·  ";
const REPEAT = 3;

/** The words travel slowly along the dome of the footer, a little faster while the page scrolls. */
export default function WelcomeArc() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const path = svg?.querySelector("textPath");
    const text = svg?.querySelector("text");
    if (!svg || !path || !text || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let offset = 0;
    let last = 0;
    let y = scrollY;
    let on = false;
    let odd = false;
    let period = 0;
    // Measuring the line is slow, so it happens once, and again when the display font arrives.
    const measure = () => {
      period = text.getComputedTextLength() / REPEAT;
    };
    const frame = (now: number) => {
      raf = on ? requestAnimationFrame(frame) : 0;
      // At this pace every other frame looks the same and leaves more room for scrolling.
      odd = !odd;
      if (odd) return;
      if (!period) measure();
      const dt = Math.min(50, now - last);
      last = now;
      offset = (offset + dt * 0.02 + Math.abs(scrollY - y) * 0.25) % (period || 1);
      y = scrollY;
      path.setAttribute("startOffset", String(-offset));
    };
    document.fonts.ready.then(measure);
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(svg);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 1440 190" className="welcome-arc" aria-hidden="true">
      <path id="welcome-path" d="M46 190 A674 134 0 0 1 1394 190" fill="none" />
      <text><textPath href="#welcome-path">{LINE.repeat(REPEAT)}</textPath></text>
    </svg>
  );
}
