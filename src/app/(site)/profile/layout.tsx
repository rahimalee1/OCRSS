import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/auth-options";

export const metadata = { title: "Profile", robots: { index: false, follow: false } };

export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/profile");
  }
  return (
    <main className="pt-10">{children}</main>
  );
}
