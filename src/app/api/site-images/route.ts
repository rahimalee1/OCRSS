import { NextResponse } from "next/server";
import { refuseUnlessAdmin } from "@/app/lib/admin-session";
import { getSiteImagesFresh } from "@/app/lib/site-images";

export const dynamic = "force-dynamic";

/** For the admin editors. Public pages read the cached copy on the server instead. */
export async function GET() {
  const refused = await refuseUnlessAdmin();
  if (refused) return refused;
  return NextResponse.json(await getSiteImagesFresh());
}
