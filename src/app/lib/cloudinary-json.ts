import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getCloudinary } from "./cloudinary";

/**
 * Small settings files kept in Cloudinary as raw JSON.
 *
 * Only the live site may change them. A copy running on someone's computer shares the same
 * Cloudinary account, so its saves go to a local .data folder instead, and a preview cannot save.
 */
const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
const IS_LOCAL = !process.env.VERCEL && !process.env.VERCEL_REGION && !process.env.LAMBDA_TASK_ROOT;
const localFile = (publicId: string) => path.join(process.cwd(), ".data", `${publicId}.json`);

async function readLocal<T>(publicId: string): Promise<T | null> {
  try {
    return JSON.parse(await readFile(localFile(publicId), "utf-8")) as T;
  } catch (e: any) {
    if (e?.code === "ENOENT") return null;
    throw e;
  }
}

/**
 * Returns null when the file does not exist yet, and throws when Cloudinary cannot be reached,
 * so callers never mistake an outage for "nothing saved".
 */
export async function readJson<T>(publicId: string, { localOnly = false } = {}): Promise<T | null> {
  if (IS_LOCAL) {
    const local = await readLocal<T>(publicId);
    if (local || localOnly) return local;
  }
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
  const json = JSON.stringify(value, null, 2);
  if (IS_LOCAL) {
    await mkdir(path.dirname(localFile(publicId)), { recursive: true });
    return writeFile(localFile(publicId), json, "utf-8");
  }
  if (IS_PREVIEW) throw new Error("Settings can only be saved on the live site.");
  const cloudinary = getCloudinary();
  await new Promise<void>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ resource_type: "raw", public_id: publicId, overwrite: true }, (error) =>
        error ? reject(error) : resolve()
      )
      .end(Buffer.from(json, "utf-8"));
  });
}
