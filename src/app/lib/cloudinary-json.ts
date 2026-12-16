import { getCloudinary } from "./cloudinary";

/**
 * Small settings files kept in Cloudinary as raw JSON.
 * Returns null when the file does not exist yet, and throws when Cloudinary cannot be reached,
 * so callers never mistake an outage for "nothing saved".
 */
export async function readJson<T>(publicId: string): Promise<T | null> {
  const cloudinary = getCloudinary();
  const url = await new Promise<string | null>((resolve, reject) => {
    cloudinary.api.resource(
      publicId,
      { resource_type: "raw" },
      (err: any, res: { secure_url?: string } | undefined) => {
        if (res?.secure_url) return resolve(res.secure_url);
        const code = err?.http_code ?? err?.error?.http_code;
        if (code === 404) return resolve(null);
        reject(new Error(`Cloudinary could not read ${publicId}`));
      }
    );
  });
  if (!url) return null;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Cloudinary could not serve ${publicId}`);
  return (await res.json()) as T;
}

export async function writeJson(publicId: string, value: unknown): Promise<void> {
  const cloudinary = getCloudinary();
  const buffer = Buffer.from(JSON.stringify(value, null, 2), "utf-8");
  await new Promise<void>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ resource_type: "raw", public_id: publicId, overwrite: true }, (error) =>
        error ? reject(error) : resolve()
      )
      .end(buffer);
  });
}
