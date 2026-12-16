import { NextResponse, type NextRequest } from "next/server";

/**
 * A Vercel preview shares the live site's Stripe account and stored settings. So that looking
 * around a preview can never charge a card or change the live site, these actions are off there.
 */
export function middleware(request: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview" || request.method === "GET") return NextResponse.next();
  const error = request.nextUrl.pathname.startsWith("/api/stripe")
    ? "This is a preview of the new site, so payments are switched off. No card was charged."
    : "This is a preview of the new site, so changes are not saved here.";
  return NextResponse.json({ error }, { status: 403 });
}

export const config = {
  matcher: [
    "/api/stripe/:path*", "/api/upload-image", "/api/update-contact", "/api/site-images", "/api/site-contact",
    "/api/admin-avatar", "/api/admin-email", "/api/change-password",
  ],
};
