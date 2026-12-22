import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions, SESSION_SECONDS } from "@/app/api/auth/auth-options";
import {
  AccountChanged,
  TooManyTries,
  adminStamp,
  checkAdminPassword,
  getAdminCredentials,
  mayReadFresh,
  type AdminCredentials,
} from "./admin-credentials";
import { visitor } from "./limit";

export type AdminStatus = "signed-out" | "too-old" | "expired" | "not-admin" | "unavailable" | "admin";

/** What the sign-in cookie says. This stays on the server: the browser never gets the stamp. */
const serverOptions = {
  ...authOptions,
  callbacks: {
    ...authOptions.callbacks,
    session: ({ token }: { token: Record<string, unknown> }) => ({ user: { email: token.email }, token }) as any,
  },
};

/** Who is asking. The saved account is only read for someone who signed in as the admin. */
export async function getAdminStatus({ fresh = false } = {}): Promise<AdminStatus> {
  const token = ((await getServerSession(serverOptions)) as any)?.token as
    | { email?: string; stamp?: string; signedInAt?: number }
    | undefined;
  if (!token?.email) return "signed-out";
  if (token.stamp === undefined || Date.now() - (token.signedInAt ?? 0) > SESSION_SECONDS * 1000) return "too-old";
  if (!token.stamp) return "not-admin";
  try {
    const asked = Date.now();
    let admin = await getAdminCredentials();
    // Another server may have just saved a change, so a sign-in is not refused on a remembered copy.
    if (token.stamp === adminStamp(admin) ? fresh : mayReadFresh(`recheck:${token.stamp}`)) {
      admin = await getAdminCredentials({ since: asked });
    }
    return token.stamp === adminStamp(admin) ? "admin" : "expired";
  } catch (err) {
    console.error("Admin account could not be read:", err);
    return "unavailable";
  }
}

/** For API routes: returns the refusal to send, or null when the request may go ahead. */
export async function refuseUnlessAdmin(): Promise<NextResponse | null> {
  const status = await getAdminStatus({ fresh: true });
  if (status === "admin") return null;
  if (status === "unavailable") {
    return NextResponse.json({ error: "Sign-in could not be checked just now. Please try again in a minute." }, { status: 503 });
  }
  if (status === "not-admin") {
    return NextResponse.json({ error: "This account does not have admin access." }, { status: 403 });
  }
  return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
}

/** Asks for the current password again. Returns the account it belongs to, or the refusal to send. */
export async function confirmPassword(request: Request, password: string): Promise<AdminCredentials | NextResponse> {
  try {
    const creds = await checkAdminPassword(password, visitor(request.headers));
    return creds ?? NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
  } catch (err) {
    if (!(err instanceof TooManyTries)) throw err;
    return NextResponse.json({ error: "Too many wrong passwords. Please wait 15 minutes and try again." }, { status: 429 });
  }
}

/** The answer when saving an account change failed. */
export function saveFailed(err: unknown, message: string): NextResponse {
  if (err instanceof AccountChanged) {
    return NextResponse.json({ error: "The account was changed at the same time. Please sign in again." }, { status: 409 });
  }
  console.error(message, err);
  return NextResponse.json({ error: message }, { status: 500 });
}
