import { createCipheriv, createDecipheriv, createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { readJson, writeJson } from "./cloudinary-json";
import { allow, forget } from "./limit";

/**
 * The one admin account. Until the admin changes something it comes from ADMIN_EMAIL and
 * ADMIN_PASSWORD. After that, the saved copy wins.
 *
 * Files in Cloudinary can be downloaded by anyone who has the address, so the saved copy is
 * encrypted with AUTH_SECRET. If AUTH_SECRET is ever replaced, delete this file in Cloudinary:
 * sign-in then goes back to ADMIN_EMAIL and ADMIN_PASSWORD. If this file is ever deleted, replace
 * ADMIN_PASSWORD and AUTH_SECRET as well, so that no earlier sign-in is accepted again.
 */
const FILE = "config/admin-account";
const CACHE_MS = 30_000;
const TRIES = 10;
const TRIES_MS = 15 * 60_000;
/** Cloudinary allows a limited number of reads an hour. This many are left to each kind of public request. */
const FRESH_READS_PER_HOUR = 60;

export interface AdminCredentials {
  email: string;
  /** Null while the password still comes from ADMIN_PASSWORD. */
  passwordHash: string | null;
  avatarUrl: string | null;
  /** When the email or password last changed. */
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

/** `at` is when the read began, so a change saved during a read is never taken for an older one. */
let cache: { value: AdminCredentials; at: number } | null = null;
let reading: Promise<AdminCredentials> | null = null;
let failed: { err: unknown; at: number } | null = null;
const FAILED_MS = 10_000;

/**
 * Throws when the saved account cannot be read. It never falls back or saves anything by itself.
 * `fresh` always reads. `since` accepts a remembered copy only if it was read at or after that time.
 */
export async function getAdminCredentials({ fresh = false, since = 0 } = {}): Promise<AdminCredentials> {
  if (fresh) return read();
  const now = Date.now();
  if (cache && cache.at >= Math.max(since, now - CACHE_MS)) return cache.value;
  // During an outage, or when Cloudinary's hourly allowance is used up, do not keep asking.
  if (failed && now - failed.at < FAILED_MS) throw failed.err;
  if (since) return read();
  reading ??= read().finally(() => (reading = null));
  return reading;
}

async function read(): Promise<AdminCredentials> {
  const at = Date.now();
  try {
    const value = await load();
    if (!cache || cache.at <= at) cache = { value, at };
    failed = null;
    return value;
  } catch (err) {
    failed = { err, at };
    throw err;
  }
}

async function load(): Promise<AdminCredentials> {
  const sealed = await readJson<Sealed>(FILE, { localOnly: true });
  if (sealed) return unseal(sealed);
  const email = process.env.ADMIN_EMAIL?.trim();
  if (!email) throw new Error("ADMIN_EMAIL is not set.");
  return { email, passwordHash: null, avatarUrl: null, changedAt: 0 };
}

/** Whether a request from someone who may not be the admin may still cause a read from Cloudinary. */
export const mayReadFresh = (reason: string) => allow(`fresh-reads:${reason}`, FRESH_READS_PER_HOUR, 60 * 60_000);

/** Shown when a visitor gave the wrong password too often. */
export class TooManyTries extends Error {}
/** The account was changed by someone else after the password was checked. */
export class AccountChanged extends Error {}

const digest = (text: string) => createHash("sha256").update(text).digest();

function originalPassword() {
  const original = process.env.ADMIN_PASSWORD?.trim();
  if (!original) throw new Error("ADMIN_PASSWORD is not set.");
  return original;
}

/**
 * Identifies the exact email and password a sign-in was made with. A sign-in is only good while
 * this stays the same, wherever the change is made: here, or in Vercel's settings.
 * Server only: never put it in the session that is sent to the browser.
 */
export function adminStamp(creds: AdminCredentials): string {
  const password = creds.passwordHash ?? digest(originalPassword()).toString("base64");
  return createHmac("sha256", key())
    .update(JSON.stringify(["sign-in", normalEmail(creds.email), password, creds.changedAt]))
    .digest("base64url");
}

const CODE_MS = 15 * 60_000;

/**
 * The code that proves someone can read mail at `email`. Nothing is stored: it follows from the
 * account and the time, so it stops working once the account changes or after 15 to 30 minutes.
 */
export function emailCode(admin: AdminCredentials, email: string, now = Date.now()): string {
  const bytes = createHmac("sha256", key())
    .update(JSON.stringify(["email-code", normalEmail(email), adminStamp(admin), Math.floor(now / CODE_MS)]))
    .digest();
  return String(bytes.readUInt32BE(0) % 100_000_000).padStart(8, "0");
}

export function isEmailCode(admin: AdminCredentials, email: string, code: string): boolean {
  const now = Date.now();
  return [now, now - CODE_MS].some((t) => timingSafeEqual(digest(code), digest(emailCode(admin, email, t))));
}

/** Saves a change, unless the account is no longer the one that `checked` was read from. */
async function update(checked: AdminCredentials, change: Partial<AdminCredentials>) {
  const current = await getAdminCredentials({ fresh: true });
  if (adminStamp(current) !== adminStamp(checked)) throw new AccountChanged("The admin account has just been changed.");
  const value = { ...current, ...change };
  await writeJson(FILE, seal(value));
  cache = { value, at: Date.now() };
}

async function matches(creds: AdminCredentials, password: string): Promise<boolean> {
  if (creds.passwordHash) return bcrypt.compare(password, creds.passwordHash);
  return timingSafeEqual(digest(password), digest(originalPassword()));
}

/**
 * The account when the password (and the email, when given) is right, otherwise null.
 * `who` is the visitor's address. Throws TooManyTries after too many wrong passwords from there.
 */
async function check(password: string, who: string, email?: string): Promise<AdminCredentials | null> {
  // A request can carry anything, not only text.
  if (typeof password !== "string" || (email !== undefined && typeof email !== "string")) return null;
  const tries = `password:${who}`;
  if (!allow(tries, TRIES, TRIES_MS)) throw new TooManyTries("Too many tries.");
  const creds = await getAdminCredentials({ fresh: mayReadFresh("sign-in") });
  // The password is always checked, so the time taken does not tell whether the email is right.
  const ok = await matches(creds, password);
  if (!ok || (email !== undefined && normalEmail(email) !== normalEmail(creds.email))) return null;
  forget(tries);
  return creds;
}

export const checkAdminLogin = (email: string, password: string, who: string) => check(password, who, email);
export const checkAdminPassword = (password: string, who: string) => check(password, who);

export async function updateAdminPassword(checked: AdminCredentials, password: string): Promise<void> {
  await update(checked, { passwordHash: await bcrypt.hash(password, 12), changedAt: Date.now() });
}

export async function updateAdminEmail(checked: AdminCredentials, email: string): Promise<void> {
  await update(checked, { email: normalEmail(email), changedAt: Date.now() });
}

export async function updateAdminAvatarUrl(checked: AdminCredentials, avatarUrl: string | null): Promise<void> {
  await update(checked, { avatarUrl });
}
