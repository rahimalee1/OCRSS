import { NextResponse } from "next/server";
import { refuseUnlessAdmin } from "@/app/lib/admin-session";
import { revalidatePath, revalidateTag } from "next/cache";
import type { SiteContactConfig } from "@/app/lib/site-contact";
import { SITE_CONTACT_TAG, saveSiteContact } from "@/app/lib/site-contact-store";

const VALID_KEYS: (keyof SiteContactConfig)[] = ["email", "phone", "address"];

export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const body = (await request.json()) as Partial<SiteContactConfig>;

    const filtered: Partial<SiteContactConfig> = {};
    for (const key of VALID_KEYS) {
      if (typeof body[key] === "string") {
        filtered[key] = body[key].trim();
      }
    }

    if (Object.keys(filtered).length === 0) {
      return NextResponse.json({ error: "No valid fields provided." }, { status: 400 });
    }

    const merged = await saveSiteContact(filtered);
    revalidateTag(SITE_CONTACT_TAG);
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, data: merged });
  } catch (err) {
    console.error("Update contact error:", err);
    return NextResponse.json({ error: "Failed to update contact info. Please try again." }, { status: 500 });
  }
}
