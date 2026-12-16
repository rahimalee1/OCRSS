import { NextResponse } from "next/server";
import { checkAdminPassword, updateAdminPassword } from "@/app/lib/admin-credentials";
import { refuseUnlessAdmin } from "@/app/lib/admin-session";

export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const body = await request.json();
    const { currentPassword, newPassword } = body as { currentPassword?: string; newPassword?: string };

    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
      return NextResponse.json({ error: "Current password and new password are required." }, { status: 400 });
    }

    const valid = await checkAdminPassword(currentPassword);
    if (!valid) {
      return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
    }

    await updateAdminPassword(newPassword);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Change password error:", err);
    return NextResponse.json({ error: "Failed to change password. Please try again." }, { status: 500 });
  }
}
