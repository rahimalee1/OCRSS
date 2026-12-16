import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/app/api/auth/auth-options";
import { getAdminEmail } from "@/app/lib/admin-credentials";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?callbackUrl=/admin");
  }
  const adminEmail = await getAdminEmail();
  if (session.user.email !== adminEmail) {
    redirect("/");
  }

  return (
    <main>
      <div className="wrap py-8">
        <nav className="flex items-center gap-4 mb-8 pb-4 border-b border-border dark:border-dark_border">
          <Link
            href="/admin"
            className="text-sm font-medium text-primary hover:underline"
          >
            Dashboard
          </Link>
          <Link
            href="/profile"
            className="text-sm font-medium text-midnight_text dark:text-white hover:underline"
          >
            Profile
          </Link>
          <Link
            href="/"
            className="text-sm text-muted dark:text-white/60 hover:text-primary"
          >
            Back to site
          </Link>
        </nav>
        {children}
      </div>
    </main>
  );
}

export default AdminLayout;
