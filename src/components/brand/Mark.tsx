import { MARK_DARK, MARK_LIGHT, MARK_VIEWBOX } from "./paths";

/** Three figures under an arch: the emblem from the client's logo. */
export default function Mark({ onShade = false, className }: { onShade?: boolean; className?: string }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <path d={MARK_LIGHT} fillRule="evenodd" fill={onShade ? "#a9d46a" : "#5c932c"} />
      <path d={MARK_DARK} fillRule="evenodd" fill={onShade ? "#f1f6e8" : "#1f4a1a"} />
    </svg>
  );
}
