import type { Metadata } from "next";
import Canopy from "@/components/motion/Canopy";

export const metadata: Metadata = { title: "Sign in", alternates: { canonical: "/login" }, robots: { index: false, follow: false } };

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <section className="under-nav pad-nav relative overflow-clip">
        <div className="relative z-3 pt-10">{children}</div>
        <Canopy variant="centre" />
      </section>
    </main>
  );
}
