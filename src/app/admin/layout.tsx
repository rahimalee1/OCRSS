import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminStatus } from "@/app/lib/admin-session";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const status = await getAdminStatus();
  if (status !== "admin") {
    const error = { "signed-out": "", "too-old": "SignInAgain", expired: "Expired", "not-admin": "NotAdmin", unavailable: "Unavailable" }[status];
    redirect(`/login?callbackUrl=/admin${error && `&error=${error}`}`);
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
