import { NextResponse } from "next/server";
import { getSiteContactFresh } from "@/app/lib/site-contact-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getSiteContactFresh());
}
