import type { Metadata } from "next";
import Photo from "@/components/ui/Photo";
import { PHOTOS } from "@/lib/photos";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Photo credits",
  description: "The photographers whose pictures appear on the OCRSS website.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <main className="wrap pt-12 pb-[clamp(3rem,7vw,7rem)]">
      <h1 className="display d1 text-[clamp(3.2rem,8.6vw,9rem)]">Photo credits</h1>
      <p className="lead mt-6 max-w-[56ch]">
        Photos of the Oromo community in the park belong to OCRSS. The others come from Unsplash and illustrate our
        services. The people in them are not OCRSS clients.
      </p>
      <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
        {Object.entries(PHOTOS).map(([name, p]) => (
          <li key={name}>
            <div className="arch aspect-[4/5]"><Photo src={name} thumb /></div>
            <p className="small mt-3">{p.credit ?? "OCRSS"}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
