import { NextResponse } from "next/server";
import { updateAdminEmail } from "@/app/lib/admin-credentials";
import { confirmPassword, refuseUnlessAdmin, saveFailed } from "@/app/lib/admin-session";

export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const body = await request.json();
    const { currentPassword, newEmail } = body as { currentPassword?: string; newEmail?: string };
    if (typeof currentPassword !== "string" || typeof newEmail !== "string") {
      return NextResponse.json({ error: "Current password and new email are required." }, { status: 400 });
    }

    const nextEmail = newEmail.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const admin = await confirmPassword(request, currentPassword);
    if (admin instanceof NextResponse) return admin;
    await updateAdminEmail(admin, nextEmail);
    return NextResponse.json({ success: true, email: nextEmail });
  } catch (err) {
    return saveFailed(err, "Failed to update admin email.");
  }
}

