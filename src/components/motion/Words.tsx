import type { CSSProperties } from "react";

/**
 * Splits a line into words that can move one after another. The sentence stays ordinary text.
 * "rise": words lift into place when the page opens. "lit": words light up as they are scrolled past.
 */
export default function Words({ text, as, from = 0 }: { text: string; as: "rise" | "lit"; from?: number }) {
  const words = text.split(" ");
  return words.map((word, i) => {
    const style = { "--i": i + from, "--n": words.length } as CSSProperties;
    return (
      <span key={i}>
        {as === "rise" ? <span className="word"><span style={style}>{word}</span></span> : <span className="lit" style={style}>{word}</span>}
        {i < words.length - 1 && " "}
      </span>
    );
  });
}
