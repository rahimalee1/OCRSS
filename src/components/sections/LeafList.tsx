import { LEAF_PATH } from "@/components/brand/leaf";

export default function LeafList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1.75rem_1fr] gap-4">
          <svg viewBox="0 0 100 44" aria-hidden="true" className="mt-[0.45em] w-7 text-leaf"><path d={LEAF_PATH} fill="currentColor" /></svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
