import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sign in", alternates: { canonical: "/login" }, robots: { index: false, follow: false } };

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <main className="pt-10">{children}</main>;
}
