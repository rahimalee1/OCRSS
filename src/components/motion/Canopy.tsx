"use client";

import { useEffect, useRef } from "react";
import { LEAF_PATH } from "@/components/brand/leaf";

/**
 * The canopy: boughs of the logo's laurel leaf, drawn on one 2D canvas.
 * It grows in once, then moves in a light wind. Leaves part around the pointer and
 * scrolling adds a gust. It stops when off screen and is a still drawing under reduced motion.
 */

type Bough = [x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, twigs: number];

/**
 * Each bough is a curve from where it enters to its tip. Numbers are fractions of the canvas;
 * in the phone and wide layouts, heights are fractions of the photo arch, so branches stay above faces.
 */
type Variant = "hero" | "page" | "wide" | "centre" | "masthead";

const LAYOUTS: Record<Variant | "heroPhone" | "pagePhone" | "left", Bough[]> = {
  hero: [
    [1.04, -0.06, 0.86, 0.1, 0.6, 0.045, 15],
    [1.03, 0.02, 0.95, 0.13, 0.82, 0.07, 10],
    [0.82, -0.1, 0.74, 0.07, 0.63, 0.12, 9],
    [1.05, 0.12, 1.0, 0.3, 0.985, 0.52, 9],
    [0.74, -0.1, 0.62, 0.0, 0.5, -0.035, 8],
  ],
  heroPhone: [
    [1.08, 0.0, 0.8, 0.12, 0.42, 0.03, 10],
    [1.07, 0.08, 1.02, 0.25, 0.985, 0.42, 6],
    [-0.08, 0.02, 0.06, 0.14, 0.2, 0.07, 5],
  ],
  page: [
    [1.04, -0.16, 0.92, 0.04, 0.72, -0.03, 11],
    [1.05, 0.02, 1.0, 0.22, 0.985, 0.4, 7],
    [0.82, -0.16, 0.72, 0.0, 0.61, 0.03, 6],
  ],
  // Mirrored. People sit close to the outer edge there, so no long branch hangs on that side.
  left: [
    [1.04, -0.16, 0.92, 0.02, 0.72, -0.05, 11],
    [1.06, -0.08, 1.03, 0.03, 0.97, 0.06, 4],
    [0.84, -0.16, 0.76, -0.03, 0.67, 0.0, 6],
  ],
  // One arch in the middle: a long branch from each side meets above it.
  centre: [
    [1.04, -0.12, 0.84, 0.1, 0.57, -0.01, 15],
    [1.05, 0.04, 1.0, 0.22, 0.978, 0.36, 7],
    [-0.04, -0.14, 0.14, 0.05, 0.4, -0.05, 12],
  ],
  // A headline runs the full width, so the branch keeps to the top edge.
  masthead: [
    [1.04, -0.1, 0.88, 0.04, 0.6, -0.06, 13],
    [1.05, 0.02, 1.005, 0.2, 0.985, 0.34, 6],
  ],
  wide: [
    [1.04, -0.02, 0.86, 0.16, 0.62, 0.02, 14],
    [1.04, 0.12, 1.0, 0.3, 0.965, 0.46, 6],
    [-0.04, 0.04, 0.08, 0.2, 0.22, 0.08, 8],
  ],
  pagePhone: [
    [1.08, 0.0, 0.88, 0.09, 0.62, 0.02, 7],
    [1.08, 0.02, 1.06, 0.16, 1.02, 0.28, 4],
  ],
};

const COLOURS = ["#1f4a1a", "#2f6b22", "#3f7d24", "#5c932c", "#5c932c", "#7fb23f", "#a9d46a"];
const STEM = "#2c5a20";

interface Leaf {
  x: number; y: number; a: number; len: number; c: number;
  order: number; depth: number;
  px: number; py: number; pr: number;
}
/** A leaf that has let go of its branch. */
interface Loose { x: number; y: number; a: number; len: number; c: number; born: number; fall: number; phase: number; life: number }
interface Twig { pts: [number, number][]; w: number; order: number; depth: number }

function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

/** top: where a photo arch starts, when branches hang around one. drop: moves everything down. */
function build(layout: Bough[], w: number, h: number, scale: number, top?: number, drop = 0) {
  const r = rng(11);
  const leaves: Leaf[] = [];
  const twigs: Twig[] = [];
  for (const [x0, y0, cx, cy, x1, y1, n] of layout) {
    const at = (t: number): [number, number] => {
      const u = 1 - t;
      return [(u * u * x0 + 2 * u * t * cx + t * t * x1) * w, (top ?? drop) + (u * u * y0 + 2 * u * t * cy + t * t * y1) * h];
    };
    const main: [number, number][] = [];
    for (let i = 0; i <= 16; i++) main.push(at(i / 16));
    twigs.push({ pts: main, w: 5.5 * scale, order: 0, depth: 0.25 });

    for (let i = 0; i < n; i++) {
      const t = 0.1 + (0.9 * (i + 0.6 * r())) / n;
      const [bx, by] = at(t);
      const [nx, ny] = at(Math.min(1, t + 0.02));
      const along = Math.atan2(ny - by, nx - bx);
      const side = i % 2 ? 1 : -1;
      // Twigs lean along the bough and droop slightly, as a loaded branch does.
      let a = along + side * (0.45 + r() * 0.65);
      // Above a phone photo there is text, so every twig hangs down.
      if (top !== undefined && Math.sin(a) < 0.1) a = 2 * along - a;
      const steps = 4 + Math.floor(r() * 4);
      const step = (17 + r() * 8) * scale;
      const pts: [number, number][] = [[bx, by]];
      let x = bx;
      let y = by;
      for (let k = 0; k < steps; k++) {
        a += (Math.PI / 2 - a) * 0.05 + (r() - 0.5) * 0.18;
        x += Math.cos(a) * step;
        y += Math.sin(a) * step;
        pts.push([x, y]);
        const order = t * 0.6 + (k / steps) * 0.3;
        const depth = 0.4 + (k / steps) * 0.6;
        for (const s of [1, -1]) {
          leaves.push({
            x, y, order, depth, px: 0, py: 0, pr: 0,
            a: a + s * (0.62 + r() * 0.35),
            len: (27 + r() * 19) * scale,
            c: Math.floor(r() * COLOURS.length),
          });
        }
      }
      leaves.push({
        x, y, order: t * 0.6 + 0.32, depth: 1, px: 0, py: 0, pr: 0,
        a, len: (32 + r() * 16) * scale, c: 3 + Math.floor(r() * 4),
      });
      twigs.push({ pts, w: 1.8 * scale, order: t * 0.6, depth: 0.7 });
    }
  }
  // Dark leaves sit behind light ones, which gives the canopy depth.
  leaves.sort((p, q) => p.c - q.c);
  return { leaves, twigs };
}

function sprites(size: number) {
  return COLOURS.map((colour) => {
    const c = document.createElement("canvas");
    c.width = Math.ceil(size);
    c.height = Math.ceil(size * 0.46);
    const g = c.getContext("2d")!;
    g.scale(size / 100, size / 100);
    g.fillStyle = colour;
    g.fill(new Path2D(LEAF_PATH));
    g.strokeStyle = "rgba(241,246,232,0.35)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(4, 22);
    g.quadraticCurveTo(50, 18, 90, 22);
    g.stroke();
    return c;
  });
}

const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);

export default function Canopy({ variant = "page", flip = false, bare = false }: { variant?: Variant; flip?: boolean; bare?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let start = 0;
    let gust = 0;
    let lastY = window.scrollY;
    let scene: ReturnType<typeof build> = { leaves: [], twigs: [] };
    let art: HTMLCanvasElement[] = [];
    let loose: Loose[] = [];
    let nextDrop = 1.2;
    let drawn = 0;
    let words: { l: number; t: number; r: number; b: number }[] = [];

    /** Where the words and buttons stand, so a falling leaf can fade before it reaches them. */
    function findWords() {
      const box = canvas!.getBoundingClientRect();
      words = [...(canvas!.parentElement?.querySelectorAll("h1 > span, h2, p, dl, form, .btn, .text-link") ?? [])].map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - box.left - 34, t: r.top - box.top - 46, r: r.right - box.left + 34, b: r.bottom - box.top + 10 };
      });
    }
    const nearWords = (x: number, y: number) => words.some((k) => x > k.l && x < k.r && y > k.t && y < k.b);

    /** Now and then a leaf lets go, and more do while the page is scrolled. */
    function shed(t: number) {
      const phone = w < 1024;
      if (t < nextDrop || loose.length >= (phone ? 7 : 22) || !scene.leaves.length) return;
      nextDrop = t + ((phone ? 1.5 : 0.5) * (0.5 + Math.random())) / (1 + gust * 3);
      const from = scene.leaves[Math.floor(Math.random() * scene.leaves.length)];
      // Measured once the opening has settled, and again after a change of size.
      if (!words.length) findWords();
      if (from.x < 0 || from.x > w || from.y < 0 || nearWords(from.x, from.y)) return;
      loose.push({ x: from.x, y: from.y, a: from.a, len: from.len * 0.85, c: from.c, born: t, fall: 34 + Math.random() * 34, phase: Math.random() * 6, life: 1 });
    }

    function drawLoose(t: number) {
      loose = loose.filter((leaf) => {
        const age = t - leaf.born;
        const y = leaf.y + leaf.fall * age + 6 * Math.sin(age * 2.2 + leaf.phase);
        const x = leaf.x - age * 9 + Math.sin(age * 1.35 + leaf.phase) * 34;
        if (leaf.life < 1 || nearWords(x, y)) leaf.life -= Math.min(0.1, t - drawn) * 2.2;
        const fade = Math.min(leaf.life, (h - y) / 90, Math.max(0, 1 - (age - 11) / 2));
        if (fade <= 0) return false;
        const angle = leaf.a + Math.sin(age * 1.35 + leaf.phase) * 0.9 + age * 0.25;
        // Turning on its long side as it falls: the leaf narrows and opens again.
        const turn = 0.35 + 0.65 * Math.abs(Math.cos(age * 1.7 + leaf.phase));
        const cos = Math.cos(angle) * dpr;
        const sin = Math.sin(angle) * dpr;
        ctx!.globalAlpha = fade;
        ctx!.setTransform(cos, sin, -sin * turn, cos * turn, x * dpr, y * dpr);
        ctx!.drawImage(art[leaf.c], 0, -leaf.len * 0.22, leaf.len, leaf.len * 0.46);
        return true;
      });
      ctx!.globalAlpha = 1;
      drawn = t;
    }
    const pointer = { x: -9999, y: -9999 };

    const sway = (x: number, y: number, depth: number, t: number): [number, number] => {
      const wind = 1 + gust;
      return [
        Math.sin(t * 0.9 + x * 0.005 + y * 0.003) * 7 * depth * wind + Math.sin(t * 2.1 + x * 0.013) * 1.6 * depth,
        Math.cos(t * 0.7 + x * 0.004) * 4.5 * depth * wind,
      ];
    };

    function draw(t: number, grown: number) {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = STEM;
      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";
      for (const twig of scene.twigs) {
        const g = ease((grown * 1.5 - twig.order) * 2.2);
        if (g <= 0) continue;
        const last = Math.max(1, Math.round((twig.pts.length - 1) * g));
        ctx!.lineWidth = twig.w;
        ctx!.beginPath();
        for (let i = 0; i <= last; i++) {
          const [x, y] = twig.pts[i];
          const [dx, dy] = sway(x, y, twig.depth * (0.5 + (0.5 * i) / twig.pts.length), t);
          if (i) ctx!.lineTo(x + dx, y + dy);
          else ctx!.moveTo(x + dx, y + dy);
        }
        ctx!.stroke();
      }
      const R = 130;
      for (const leaf of scene.leaves) {
        const g = ease((grown * 1.5 - leaf.order) * 2.2);
        if (g <= 0) continue;
        const [dx, dy] = sway(leaf.x, leaf.y, leaf.depth, t);
        const x = leaf.x + dx;
        const y = leaf.y + dy;
        const ox = x - pointer.x;
        const oy = y - pointer.y;
        const d = Math.hypot(ox, oy);
        const push = d < R ? Math.pow(1 - d / R, 1.5) : 0;
        leaf.px += ((push ? (ox / (d || 1)) * push * 46 : 0) - leaf.px) * 0.09;
        leaf.py += ((push ? (oy / (d || 1)) * push * 46 : 0) - leaf.py) * 0.09;
        leaf.pr += (push * (ox > 0 ? 0.9 : -0.9) - leaf.pr) * 0.09;
        const flutter = Math.sin(t * 1.5 + leaf.x * 0.02 + leaf.y * 0.01) * 0.09 * leaf.depth * (1 + gust);
        const angle = leaf.a + leaf.pr + flutter;
        const s = g * dpr;
        const cos = Math.cos(angle) * s;
        const sin = Math.sin(angle) * s;
        ctx!.setTransform(cos, sin, -sin, cos, (x + leaf.px) * dpr, (y + leaf.py) * dpr);
        ctx!.drawImage(art[leaf.c], 0, -leaf.len * 0.22, leaf.len, leaf.len * 0.46);
      }
    }

    // Phones draw every other frame, which leaves room for smooth scrolling. Any device that
    // still falls behind draws one frame fewer again: the leaves drift slowly enough to hide it.
    let every = 1;
    let count = 0;
    let last = 0;
    let pace = 16.7;
    function frame(now: number) {
      raf = 0;
      if (!start) start = now;
      if (last) pace += (Math.min(now - last, 60) - pace) * 0.08;
      last = now;
      const phone = w < 1024;
      every = Math.max(every, phone ? 2 : 1);
      if (pace > 19.5 && every < (phone ? 4 : 3)) {
        every++;
        pace = 16.7;
      }
      if (count++ % every) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const t = (now - start) / 1000;
      gust *= 0.965;
      draw(t, Math.min(1, t / 1.5));
      if (!bare) shed(t);
      drawLoose(t);
      if (visible && !document.hidden && !still.matches) raf = requestAnimationFrame(frame);
    }
    const play = () => {
      if (still.matches) draw(0, 1);
      else if (!raf && visible) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    function resize() {
      const box = canvas!.getBoundingClientRect();
      if (!box.width || (Math.round(box.width) === w && Math.round(box.height) === h)) return;
      w = Math.round(box.width);
      h = Math.round(box.height);
      const phone = w < 1024;
      dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2);
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      const scale = phone ? Math.max(0.62, Math.min(0.95, w / 560)) : Math.max(0.85, Math.min(1.5, w / 1300));
      const parent = canvas!.parentElement;
      // These sections run up behind the header, so the branches hang from the top of the screen.
      const nav = parent?.classList.contains("under-nav") ? (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0) : 0;
      const arch = (phone || variant === "wide") &&
        (parent?.querySelector("[data-anchor]") ?? parent?.querySelector(".arch"))?.getBoundingClientRect();
      const key = phone ? (variant === "hero" ? "heroPhone" : "pagePhone") : flip ? "left" : variant;
      const layout = flip
        ? LAYOUTS[key].map(([x0, y0, cx, cy, x1, y1, n]): Bough => [1 - x0, y0, 1 - cx, cy, 1 - x1, y1, n])
        : LAYOUTS[key];
      scene = arch ? build(layout, w, arch.height, scale, arch.top - box.top) : build(layout, w, (Math.min(h, window.innerHeight * 1.1) - nav) * (phone ? 0.5 : 1), scale, undefined, nav * 0.5);
      // The 404 page: the branch is there, most of its leaves are not.
      if (bare) scene.leaves = scene.leaves.filter((_, i) => i % 11 === 0);
      art = sprites(52 * scale * dpr);
      words = [];
      if (start) draw((performance.now() - start) / 1000, 1);
      play();
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const box = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onScroll = () => {
      gust = Math.min(2.4, gust + Math.abs(window.scrollY - lastY) * 0.006);
      lastY = window.scrollY;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", play);
    still.addEventListener("change", play);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", play);
      still.removeEventListener("change", play);
    };
  }, [variant, flip, bare]);

  return <canvas ref={ref} className="canopy" aria-hidden="true" />;
}
