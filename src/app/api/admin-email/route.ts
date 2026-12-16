import { NextResponse } from "next/server";
import { checkAdminPassword, updateAdminEmail } from "@/app/lib/admin-credentials";
import { refuseUnlessAdmin } from "@/app/lib/admin-session";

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

    const ok = await checkAdminPassword(currentPassword);
    if (!ok) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }

    await updateAdminEmail(nextEmail);
    return NextResponse.json({ success: true, email: nextEmail });
  } catch (err) {
    console.error("Admin email update error:", err);
    return NextResponse.json({ error: "Failed to update admin email." }, { status: 500 });
  }
}

