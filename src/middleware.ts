import { NextResponse, type NextRequest } from "next/server";

/**
 * 1. Sign-in belongs to one address (NEXTAUTH_URL, ocrssbc.com). Someone who signed in on www
 *    was sent back to an address that did not know them, so www always forwards.
 *    Never set Vercel to forward ocrssbc.com to www: the two would chase each other.
 * 2. A Vercel preview shares the live site's Stripe account and stored settings. So that looking
 *    around a preview can never charge a card or change the live site, these actions are off there.
 */
const WRITES = /^\/api\/(stripe\/|upload-image|update-contact|admin-avatar|admin-email$|change-password)/;

export function middleware(request: NextRequest) {
  if (request.headers.get("host") === "www.ocrssbc.com") {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(`https://ocrssbc.com${pathname}${search}`, 308);
  }
  if (process.env.VERCEL_ENV === "preview" && request.method !== "GET" && WRITES.test(request.nextUrl.pathname)) {
    const error = request.nextUrl.pathname.startsWith("/api/stripe")
      ? "This is a preview of the new site, so payments are switched off. No card was charged."
      : "This is a preview of the new site, so changes are not saved here.";
    return NextResponse.json({ error }, { status: 403 });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
