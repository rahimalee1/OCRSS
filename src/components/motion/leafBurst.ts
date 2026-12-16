import { LEAF_PATH } from "@/components/brand/leaf";

const TONES = ["#a9d46a", "#8cc04a", "#5c932c", "#f5a81c", "#c9e69a"];

/** A handful of leaves thrown up from an element, which then fall and fade. */
export function leafBurst(from: Element, count = 14) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = from.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 44");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<path d="${LEAF_PATH}" fill="${TONES[i % TONES.length]}"/>`;
    const size = 18 + Math.random() * 16;
    svg.style.cssText = `position:fixed;z-index:80;pointer-events:none;width:${size}px;left:${box.left + box.width / 2 - size / 2}px;top:${box.top + box.height / 2}px`;
    document.body.append(svg);
    const x = (Math.random() - 0.5) * 260;
    const up = -60 - Math.random() * 130;
    const turn = (Math.random() - 0.5) * 540;
    svg.animate(
      [
        { transform: "translate(0,0) rotate(0deg) scale(0.3)", opacity: 1, easing: "cubic-bezier(0.1,0.7,0.4,1)" },
        { transform: `translate(${x * 0.7}px,${up}px) rotate(${turn * 0.6}deg) scale(1)`, opacity: 1, offset: 0.35, easing: "cubic-bezier(0.4,0,0.7,1)" },
        { transform: `translate(${x}px,${up + 230}px) rotate(${turn}deg) scale(0.9)`, opacity: 0 },
      ],
      { duration: 1500 + Math.random() * 700 }
    ).onfinish = () => svg.remove();
  }
}
