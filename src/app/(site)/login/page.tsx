import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/auth-options";
import { getAdminStatus } from "@/app/lib/admin-session";
import { safePath } from "@/lib/safe-path";
import LoginClient from "./LoginClient";

const TRY_AGAIN = "Sign-in did not finish. Please try again.";
const MESSAGES: Record<string, string> = {
  NotAdmin: "This account does not have access to the admin area. Sign in with the society's admin email instead.",
  Expired: "The admin email or password was changed. Please sign in again.",
  SessionRequired: "Please sign in to continue.",
  AccessDenied: "Google did not give access. Please try again or use email.",
  SignInAgain: "Please sign in again.",
  TooManyTries: "Too many wrong passwords. Please wait 15 minutes and try again.",
  Unavailable: "Sign-in could not be checked just now. Please try again in a minute.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const { callbackUrl, error } = await searchParams;
  const next = safePath(callbackUrl);

  let problem = error;
  if (!error && (await getServerSession(authOptions))?.user) {
    if (next) redirect(next);
    const status = await getAdminStatus();
    if (status === "admin") redirect("/admin");
    if (status === "not-admin") redirect("/profile");
    // The sign-in no longer counts, so show the form and say why.
    problem = { "signed-out": undefined, "too-old": "SignInAgain", expired: "Expired", unavailable: "Unavailable" }[status];
  }
  return <LoginClient next={next} message={problem ? (MESSAGES[problem] ?? TRY_AGAIN) : null} />;
}
