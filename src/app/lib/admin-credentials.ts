import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { readJson, writeJson } from "./cloudinary-json";

/**
 * The one admin account. Until the admin changes something it comes from ADMIN_EMAIL and
 * ADMIN_PASSWORD. After that, the saved copy wins.
 *
 * Files in Cloudinary can be downloaded by anyone who has the address, so the saved copy is
 * encrypted with AUTH_SECRET. If AUTH_SECRET is ever replaced, delete this file in Cloudinary:
 * sign-in then goes back to ADMIN_EMAIL and ADMIN_PASSWORD.
 */
const FILE = "config/admin-account";
const CACHE_MS = 30_000;

export interface AdminCredentials {
  email: string;
  /** Null while the password still comes from ADMIN_PASSWORD. */
  passwordHash: string | null;
  avatarUrl: string | null;
  /** When the email or password last changed. Older sign-ins stop working. */
  changedAt: number;
}

type Sealed = { v: 1; iv: string; tag: string; data: string };

export const normalEmail = (email: string) => email.trim().toLowerCase();

function key() {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set.");
  return createHash("sha256").update(`admin-account:${secret}`).digest();
}

function seal(value: AdminCredentials): Sealed {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const data = Buffer.concat([cipher.update(JSON.stringify(value), "utf-8"), cipher.final()]);
  return { v: 1, iv: iv.toString("base64"), tag: cipher.getAuthTag().toString("base64"), data: data.toString("base64") };
}

function unseal(sealed: Sealed): AdminCredentials {
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(sealed.iv, "base64"));
  decipher.setAuthTag(Buffer.from(sealed.tag, "base64"));
  const text = Buffer.concat([decipher.update(Buffer.from(sealed.data, "base64")), decipher.final()]);
  return JSON.parse(text.toString("utf-8"));
}

let cache: { value: AdminCredentials; at: number } | null = null;

/** Throws when the saved account cannot be read. It never falls back or saves anything by itself. */
export async function getAdminCredentials({ fresh = false } = {}): Promise<AdminCredentials> {
  if (!fresh && cache && Date.now() - cache.at < CACHE_MS) return cache.value;
  const sealed = await readJson<Sealed>(FILE, { localOnly: true });
  let value: AdminCredentials;
  if (sealed) {
    value = unseal(sealed);
  } else {
    const email = process.env.ADMIN_EMAIL?.trim();
    if (!email) throw new Error("ADMIN_EMAIL is not set.");
    value = { email, passwordHash: null, avatarUrl: null, changedAt: 0 };
  }
  cache = { value, at: Date.now() };
  return value;
}

async function update(change: Partial<AdminCredentials>) {
  const value = { ...(await getAdminCredentials({ fresh: true })), ...change };
  await writeJson(FILE, seal(value));
  cache = { value, at: Date.now() };
}

async function matches(creds: AdminCredentials, password: string): Promise<boolean> {
  if (creds.passwordHash) return bcrypt.compare(password, creds.passwordHash);
  const original = process.env.ADMIN_PASSWORD?.trim();
  if (!original) throw new Error("ADMIN_PASSWORD is not set.");
  const digest = (text: string) => createHash("sha256").update(text).digest();
  return timingSafeEqual(digest(password), digest(original));
}

/** The account when the email and password are right, otherwise null. */
export async function checkAdminLogin(email: string, password: string): Promise<AdminCredentials | null> {
  const creds = await getAdminCredentials({ fresh: true });
  if (normalEmail(email) !== normalEmail(creds.email)) return null;
  return (await matches(creds, password)) ? creds : null;
}

export async function checkAdminPassword(password: string): Promise<boolean> {
  return matches(await getAdminCredentials({ fresh: true }), password);
}

export async function updateAdminPassword(password: string): Promise<void> {
  await update({ passwordHash: await bcrypt.hash(password, 12), changedAt: Date.now() });
}

export async function updateAdminEmail(email: string): Promise<void> {
  await update({ email: normalEmail(email), changedAt: Date.now() });
}

export async function updateAdminAvatarUrl(avatarUrl: string | null): Promise<void> {
  await update({ avatarUrl });
}
