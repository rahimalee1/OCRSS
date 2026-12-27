import { NextResponse } from "next/server";
import { adminStamp, emailCode, isEmailCode, normalEmail, updateAdminEmail } from "@/app/lib/admin-credentials";
import { confirmPassword, refuseUnlessAdmin, saveFailed } from "@/app/lib/admin-session";
import { isEmail } from "@/app/lib/form-route";
import { allow } from "@/app/lib/limit";
import { sendNotice } from "@/app/lib/notice";

const refuse = (error: string, status = 400) => NextResponse.json({ error }, { status });
const FOOTER = "This is an automated message from the admin area of your website.";
const QUARTER_HOUR = 15 * 60_000;

/**
 * Changes the admin email in two steps: without a code, one is emailed to the new address. With the
 * code, the change is saved. Whoever reads that address becomes the admin, so it must be proven first.
 */
export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const { currentPassword, newEmail, code } = (await request.json()) as Record<string, unknown>;
    if (typeof currentPassword !== "string" || typeof newEmail !== "string") {
      return refuse("Current password and new email are required.");
    }
    const nextEmail = normalEmail(newEmail);
    if (!isEmail(nextEmail)) return refuse("Please enter a valid email address.");

    const admin = await confirmPassword(request, currentPassword);
    if (admin instanceof NextResponse) return admin;
    if (nextEmail === normalEmail(admin.email)) return refuse("That is already the admin email.");
    const account = adminStamp(admin);

    if (!code) {
      if (!allow(`email-code-sent:${account}`, 5, QUARTER_HOUR)) {
        return refuse("Several codes were sent already. Please wait 15 minutes and try again.", 429);
      }
      try {
        await sendNotice({
          to: nextEmail,
          subject: "Your code to confirm this email address",
          title: "Confirm this email address",
          badge: "Admin email",
          color: "#1f4a1a",
          footer: FOOTER,
          sections: [
            {
              rows: [
                ["Code", emailCode(admin, nextEmail)],
                ["Valid for", "15 minutes"],
                ["Not you?", "Someone entered this address by mistake. You can ignore this email."],
              ],
            },
          ],
        });
      } catch (err) {
        console.error("The admin email code could not be sent:", err);
        return refuse("The code could not be sent just now. Please try again later.", 500);
      }
      return NextResponse.json({ codeSent: true });
    }

    if (!allow(`email-code-tried:${account}`, 10, QUARTER_HOUR)) {
      return refuse("Too many wrong codes. Please wait 15 minutes and try again.", 429);
    }
    if (typeof code !== "string" || !isEmailCode(admin, nextEmail, code.replace(/\s/g, ""))) {
      return refuse("That code is not right, or it has run out. Check it, or send a new one.");
    }
    await updateAdminEmail(admin, nextEmail);
    // Tell the old address, so that a change nobody there asked for is noticed.
    await sendNotice({
      to: admin.email,
      subject: "The admin email of your website was changed",
      title: "Admin email changed",
      badge: "Admin email",
      color: "#1f4a1a",
      footer: FOOTER,
      sections: [{ rows: [["New admin email", nextEmail], ["Not you?", "Contact the person who looks after your website straight away."]] }],
    }).catch((err) => console.error("The old admin address could not be told about the change:", err));
    return NextResponse.json({ success: true, email: nextEmail });
  } catch (err) {
    return saveFailed(err, "Failed to update admin email.");
  }
}
