import { NextResponse } from "next/server";
import Stripe from "stripe";
import { toCents } from "@/app/lib/donation";
import { asText, isEmail } from "@/app/lib/form-route";
import { allow, visitor } from "@/app/lib/limit";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

const MIN_CENTS = 50;
const refuse = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const firstName = asText(body?.firstName).slice(0, 100);
  const lastName = asText(body?.lastName).slice(0, 100);
  const email = asText(body?.email);
  if (!firstName || !email || !body?.amount) return refuse("Please fill in your name, email and amount.", 400);
  if (!isEmail(email)) return refuse("Please check your email address.", 400);

  const cents = toCents(body.amount);
  if (cents === null) return refuse("Please enter the amount as a number, for example 25 or 25.50.", 400);
  if (cents < MIN_CENTS) return refuse("The smallest donation is $0.50 CAD.", 400);

  // High, because everyone at a fundraising event may share one address.
  if (!allow(`checkout:${visitor(request.headers)}`, 100, 60 * 60_000)) {
    return refuse("The payment page was opened many times from your connection. Please try again in an hour.", 429);
  }

  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "cad",
            unit_amount: cents,
            product_data: {
              name: "Donation to OCRSS",
              description:
                "Oromo Cultural Resettlement Services Society — your gift supports settlement, education, and community programs.",
            },
          },
          quantity: 1,
        },
      ],
      metadata: { firstName, lastName, email, anonymous: body.anonymous === true ? "true" : "false" },
      success_url: `${baseUrl}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/donate/cancel`,
    });
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    return refuse("The payment page could not be opened just now. No card was charged. Please try again later.", 500);
  }
}
