import { NextResponse } from "next/server";
import { getAdminStatus } from "@/app/lib/admin-session";

export const dynamic = "force-dynamic";

/** Tells the signed-in visitor whether they are the admin. The admin's address is never sent out. */
export async function GET() {
  return NextResponse.json({ isAdmin: (await getAdminStatus()) === "admin" });
}
