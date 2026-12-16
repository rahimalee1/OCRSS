import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "@/app/api/auth/auth-options";
import { getAdminCredentials, normalEmail } from "./admin-credentials";

export type AdminStatus = "signed-out" | "expired" | "not-admin" | "unavailable" | "admin";

/** Who is asking. The saved account is only read for someone who is signed in. */
export async function getAdminStatus(): Promise<AdminStatus> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return "signed-out";
  const { provider, signedInAt = 0 } = session as { provider?: string; signedInAt?: number };
  try {
    const admin = await getAdminCredentials();
    if (provider === "credentials") return signedInAt >= admin.changedAt ? "admin" : "expired";
    return normalEmail(session.user.email) === normalEmail(admin.email) ? "admin" : "not-admin";
  } catch (err) {
    console.error("Admin account could not be read:", err);
    return "unavailable";
  }
}

/** For API routes: returns the refusal to send, or null when the request may go ahead. */
export async function refuseUnlessAdmin(): Promise<NextResponse | null> {
  const status = await getAdminStatus();
  if (status === "admin") return null;
  if (status === "unavailable") {
    return NextResponse.json({ error: "Sign-in could not be checked just now. Please try again in a minute." }, { status: 503 });
  }
  if (status === "not-admin") {
    return NextResponse.json({ error: "This account does not have admin access." }, { status: 403 });
  }
  return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
}
