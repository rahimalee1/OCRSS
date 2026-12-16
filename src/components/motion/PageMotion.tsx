"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Mark from "@/components/brand/Mark";

const COVER_MS = 520;
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Page changes (the veil) and the gathering of content as it comes into view. */
export default function PageMotion() {
  const pathname = usePathname();
  const [veil, setVeil] = useState<"rest" | "cover" | "lift">("rest");
  const coveredAt = useRef(0);
  const first = useRef(true);

  // Cover as soon as an internal link is pressed. Navigation is never delayed by it.
  useEffect(() => {
    let bail: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || reduced()) return;
      coveredAt.current = performance.now();
      setVeil("cover");
      clearTimeout(bail);
      bail = setTimeout(() => setVeil((v) => (v === "cover" ? "lift" : v)), 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(bail);
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const wait = Math.max(0, COVER_MS - (performance.now() - coveredAt.current));
    // Lift onto a finished page: wait for the opening photo, but never longer than a second.
    let live = true;
    const hero = document.querySelector<HTMLImageElement>('main img[fetchpriority="high"]');
    const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));
    Promise.all([sleep(wait), Promise.race([hero?.decode().catch(() => {}), sleep(1000)])]).then(() => {
      if (live) setVeil((v) => (v === "cover" ? "lift" : v));
    });
    return () => {
      live = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (veil !== "lift") return;
    const t = setTimeout(() => setVeil("rest"), 700);
    return () => clearTimeout(t);
  }, [veil]);

  useEffect(() => {
    if (reduced()) return;
    const items = [...document.querySelectorAll<HTMLElement>("[data-gather]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight * 0.95
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("gathered");
          el.classList.remove("pre-gather");
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    for (const el of items) {
      const from = el.dataset.gather;
      el.style.setProperty("--from-x", from === "left" ? "-3.5rem" : from === "right" ? "3.5rem" : "0px");
      el.classList.add("pre-gather");
      io.observe(el);
    }
    return () => {
      io.disconnect();
      items.forEach((el) => el.classList.remove("pre-gather"));
    };
  }, [pathname]);

  return (
    <div className="veil" data-state={veil} aria-hidden="true">
      <Mark onShade className="w-40" />
    </div>
  );
}
