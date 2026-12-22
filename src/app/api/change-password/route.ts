import { NextResponse } from "next/server";
import { updateAdminPassword } from "@/app/lib/admin-credentials";
import { confirmPassword, refuseUnlessAdmin, saveFailed } from "@/app/lib/admin-session";

export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const body = await request.json();
    const { currentPassword, newPassword } = body as { currentPassword?: string; newPassword?: string };

    if (typeof currentPassword !== "string" || typeof newPassword !== "string") {
      return NextResponse.json({ error: "Current password and new password are required." }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
    }

    const admin = await confirmPassword(request, currentPassword);
    if (admin instanceof NextResponse) return admin;
    await updateAdminPassword(admin, newPassword);

    return NextResponse.json({ success: true });
  } catch (err) {
    return saveFailed(err, "Failed to change password. Please try again.");
  }
}
