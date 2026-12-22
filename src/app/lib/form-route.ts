import { NextResponse } from "next/server";
import { allow, visitor } from "./limit";
import { sendNotice, type Notice } from "./notice";

const MAX_BODY = 100_000;
const MAX_FIELD = 5_000;
// Generous, because people at the society's office or a library share one address.
// It counts all forms together, because donation notices use the same mailbox.
const SENDS = 60;
const SENDS_MS = 60 * 60_000;

export const isEmail = (text: string) => text.length <= 254 && /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(text);

/** A value from a form as trimmed text. Anything that is not plain text counts as empty. */
export const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const refuse = (error: string, status: number) => NextResponse.json({ error }, { status });

/** A public form that is emailed to staff. A field that was not filled in reads as "". */
export function formRoute(options: {
  name: string;
  required: string[];
  missing: string;
  notice: (field: (name: string) => string) => Notice;
}) {
  return async function POST(request: Request) {
    let body: Record<string, unknown>;
    try {
      const text = await request.text();
      if (text.length > MAX_BODY) return refuse("That is too long to send. Please shorten it.", 413);
      body = JSON.parse(text);
      if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
    } catch {
      return refuse("That could not be read. Please try again.", 400);
    }
    const field = (name: string) => (Object.hasOwn(body, name) ? asText(body[name]) : "");
    if (Object.keys(body).some((name) => field(name).length > MAX_FIELD)) {
      return refuse("One of your answers is too long. Please shorten it.", 400);
    }
    if (options.required.some((name) => !field(name))) return refuse(options.missing, 400);
    if (!isEmail(field("email"))) return refuse("Please check your email address.", 400);
    if (!allow(`form:${visitor(request.headers)}`, SENDS, SENDS_MS)) {
      return refuse("Many forms were sent from your connection. Please try again in an hour, or call us.", 429);
    }
    try {
      await sendNotice(options.notice(field));
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error(`The ${options.name} email could not be sent:`, err);
      return refuse("Your message could not be sent just now. Please try again later, or call us.", 500);
    }
  };
}
