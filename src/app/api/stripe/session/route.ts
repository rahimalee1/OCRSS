import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import Stripe from "stripe";
import { fromCents } from "@/app/lib/donation";
import { allow, visitor } from "@/app/lib/limit";
import { sendNotice } from "@/app/lib/notice";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

const refuse = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Payments this server has already emailed about. */
const told = new Set<string>();
const TOLD = "staff_emailed";
/** "2:1766000000000" means the second try to email staff began then. "2:0" means it failed. */
const TRY = "staff_email_try";
const TRY_MS = 2 * 60_000;

type Claim = "done" | "busy" | "mine" | "unknown";

/**
 * Lets one server at a time email staff about a payment. Stripe refuses a second, different request
 * with the same idempotency key, so of two servers that ask together only one gets the try.
 */
async function claim(payment: string): Promise<{ state: Claim; count: number }> {
  let count = 1;
  try {
    const { metadata } = await stripe.paymentIntents.retrieve(payment);
    if (metadata?.[TOLD]) return { state: "done", count };
    const [last, began] = (metadata?.[TRY] ?? "0:0").split(":").map(Number);
    if (Date.now() - began < TRY_MS) return { state: "busy", count };
    count = last + 1;
    await stripe.paymentIntents.update(
      payment,
      { metadata: { [TRY]: `${count}:${Date.now()}:${randomUUID()}` } },
      { idempotencyKey: `staff-email-${payment}-${count}` },
    );
    return { state: "mine", count };
  } catch (err) {
    // 409: the other server's request is still being handled.
    if (err instanceof Stripe.errors.StripeError && (err.type === "StripeIdempotencyError" || err.statusCode === 409)) {
      return { state: "busy", count };
    }
    // A second email is better than none.
    console.error("Could not check whether staff were emailed", err);
    return { state: "unknown", count };
  }
}

/** Emails staff once per payment. The note on the Stripe payment lets every server know it was done. */
async function tellStaff(session: Stripe.Checkout.Session) {
  if (told.has(session.id)) return;
  told.add(session.id);
  const payment = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id;
  const { state, count } = payment ? await claim(payment) : { state: "unknown", count: 1 };
  if (state === "done") return;
  if (state === "busy") {
    // Look again next time, in case the other server did not manage it.
    told.delete(session.id);
    return;
  }
  const note = (metadata: Record<string, string>) =>
    payment &&
    stripe.paymentIntents
      .update(payment, { metadata })
      .catch((err) => console.error("Could not note whether staff were emailed", err));
  const { firstName, lastName, email, anonymous } = session.metadata ?? {};
  try {
    await sendNotice({
      to: process.env.DONATION_TO_EMAIL,
      subject: "💚 New Donation Received (Payment Confirmed)",
      title: "New Donation Received",
      badge: "Stripe Payment: Confirmed",
      color: "#1f4a1a",
      footer: "Payment processed securely via Stripe.",
      sections: [
        {
          rows: [
            ["Full Name", [firstName, lastName].filter(Boolean).join(" ")],
            ["Email", email || session.customer_email || ""],
            ["Donation Amount", `$${fromCents(session.amount_total)} ${(session.currency ?? "cad").toUpperCase()}`],
            ["Payment Status", "PAID ✓"],
            ["Anonymous", anonymous === "true" ? "Yes" : "No"],
            ["Stripe Payment", payment ?? session.id],
          ],
        },
      ],
    });
  } catch (err) {
    told.delete(session.id);
    console.error("Failed to send donation notification email", err);
    await note({ [TRY]: `${count}:0` });
    return;
  }
  await note({ [TOLD]: "yes" });
}

export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id") ?? "";
  if (!/^cs_(live|test)_\w{10,200}$/.test(sessionId)) return refuse("This donation could not be found.", 400);
  if (!allow(`donation:${visitor(request.headers)}`, 300, 60 * 60_000)) {
    return refuse("Too many requests. Please try again later.", 429);
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    if (session.payment_status !== "paid") return refuse("Payment not completed", 400);
    await tellStaff(session);
    return NextResponse.json({
      firstName: session.metadata?.firstName ?? "",
      amount: fromCents(session.amount_total),
    });
  } catch (err) {
    console.error("Stripe session error", err);
    return refuse("This donation could not be checked just now.", 500);
  }
}
