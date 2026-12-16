import type { Metadata } from "next";

export const metadata: Metadata = { title: "Donation", robots: { index: false, follow: false } };

export default function DonateLayout({ children }: { children: React.ReactNode }) {
  return <main className="wrap flex min-h-[60svh] items-center py-16">{children}</main>;
}
