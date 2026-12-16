"use client";

import { useState, type FormEvent } from "react";
import { Email, Group, Text } from "./fields";

export const AMOUNTS = ["10", "50", "100"];

/** Collects a name, email and amount, then hands over to Stripe's own payment page. */
export default function DonationForm({ initialAmount = "" }: { initialAmount?: string }) {
  const preset = AMOUNTS.includes(initialAmount);
  const [choice, setChoice] = useState(preset || !initialAmount ? initialAmount || "50" : "other");
  const [custom, setCustom] = useState(preset ? "" : initialAmount);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const amount = choice === "other" ? custom : choice;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSending(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          amount,
          anonymous: data.get("anonymous") === "on",
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.url) throw new Error(body.error);
      window.location.href = body.url;
    } catch (err: any) {
      setError(err?.message || "The payment page did not open. Check your connection and try again.");
      setSending(false);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <fieldset>
        <legend className="field-label mb-3">Amount in Canadian dollars</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[...AMOUNTS, "other"].map((v) => (
            <label key={v} className="relative cursor-pointer">
              <input type="radio" name="choice" value={v} checked={choice === v} onChange={() => setChoice(v)} className="peer sr-only" />
              <span className="display d4 flex min-h-14 items-center justify-center rounded-full border-2 border-forest transition-colors hover:bg-ground-2 peer-checked:bg-forest peer-checked:text-ground peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-crimson">
                {v === "other" ? "Other" : `$${v}`}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {choice === "other" && (
        <div className="mt-4">
          <Text name="customAmount" label="Your amount" type="number" inputMode="decimal" min={1} step="any" required value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="25" />
        </div>
      )}
      <div className="mt-8">
        <Group title="Your details">
          <Text name="firstName" label="First name" required autoComplete="given-name" span="c3" />
          <Text name="lastName" label="Last name" required autoComplete="family-name" span="c3" />
          <Email />
        </Group>
      </div>
      <label className="mt-5 flex cursor-pointer items-center gap-3 py-1">
        <input type="checkbox" name="anonymous" className="size-5 accent-forest" />
        Keep my donation anonymous
      </label>
      <p role="alert" className={error ? "mt-5 rounded-xl bg-[#fbe4e9] px-4 py-3 font-medium text-error" : "sr-only"}>{error}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" disabled={sending} className="btn btn-give w-full sm:w-auto">
          {sending ? "Opening the payment page" : `Continue with ${amount ? `$${amount}` : "your gift"}`}
        </button>
        <p className="small soft">You pay on Stripe&apos;s secure page. We never see your card.</p>
      </div>
    </form>
  );
}
