import { NextResponse } from "next/server";
import { getSiteImagesFresh } from "@/app/lib/site-images";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getSiteImagesFresh());
}
