import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { updateAdminAvatarUrl } from "@/app/lib/admin-credentials";
import { confirmPassword, refuseUnlessAdmin, saveFailed } from "@/app/lib/admin-session";
import { getCloudinary } from "@/app/lib/cloudinary";

export async function POST(request: Request) {
  try {
    const refused = await refuseUnlessAdmin();
    if (refused) return refused;

    const token = process.env.BLOB_READ_WRITE_TOKEN;
    if (!token) {
      return NextResponse.json({ error: "Blob storage not configured." }, { status: 503 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const currentPassword = formData.get("currentPassword") as string | null;

    if (!file || !file.size) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }
    if (!currentPassword) {
      return NextResponse.json({ error: "Current password is required." }, { status: 400 });
    }

    const admin = await confirmPassword(request, currentPassword);
    if (admin instanceof NextResponse) return admin;

    const cloudinary = getCloudinary();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const publicIdBase = `admin-avatar-${Date.now()}`;

    const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "admin",
          public_id: publicIdBase,
          overwrite: true,
          resource_type: "image",
        },
        (error, result) => {
          if (error || !result?.secure_url) {
            return reject(error ?? new Error("Cloudinary upload failed"));
          }
          resolve({ secure_url: result.secure_url });
        }
      );

      uploadStream.end(buffer);
    });

    await updateAdminAvatarUrl(admin, uploadResult.secure_url);
    return NextResponse.json({ success: true, url: uploadResult.secure_url });
  } catch (err) {
    return saveFailed(err, "Failed to upload avatar.");
  }
}

