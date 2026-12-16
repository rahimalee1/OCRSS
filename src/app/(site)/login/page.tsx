import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/auth-options";
import { getAdminStatus } from "@/app/lib/admin-session";
import LoginClient from "./LoginClient";

const TRY_AGAIN = "Sign-in did not finish. Please try again.";
const MESSAGES: Record<string, string> = {
  NotAdmin: "This account does not have access to the admin area. Sign in with the society's admin email instead.",
  Expired: "The admin email or password was changed. Please sign in again.",
  SessionRequired: "Please sign in to continue.",
  AccessDenied: "Google did not give access. Please try again or use email.",
  Unavailable: "Sign-in could not be checked just now. Please try again in a minute.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const { callbackUrl, error } = await searchParams;
  // Only pages of this site: "/about" is fine, "//elsewhere.com" is not.
  const next = callbackUrl && /^\/(?![/\\])/.test(callbackUrl) ? callbackUrl : null;

  if (!error && (await getServerSession(authOptions))?.user) {
    redirect(next ?? ((await getAdminStatus()) === "admin" ? "/admin" : "/profile"));
  }
  return <LoginClient next={next} message={error ? (MESSAGES[error] ?? TRY_AGAIN) : null} />;
}
