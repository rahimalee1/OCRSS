"use client";

import { useEffect, useRef } from "react";

/** A number that counts up once when it comes into view. The page is sent with the final value. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const goal = parseInt(value, 10);
    if (!el || !goal || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    const rest = value.slice(String(goal).length);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1300);
        el.textContent = Math.round(goal * (1 - Math.pow(1 - t, 3))) + rest;
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { rootMargin: "0px 0px -15% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value]);
  // The hidden copy holds the width, so nothing beside the number moves while it counts.
  return (
    <span className="inline-grid tabular-nums">
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">{value}</span>
      <span ref={ref} className="col-start-1 row-start-1">{value}</span>
    </span>
  );
}
