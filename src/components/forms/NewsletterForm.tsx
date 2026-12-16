"use client";

import { useId, useState, type FormEvent } from "react";

export default function NewsletterForm({ source }: { source: string }) {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email")).trim();
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      setState("done");
    } catch (err: any) {
      setError(err?.message || "That did not go through. Please try again.");
      setState("idle");
    }
  };

  return (
    <div>
      {state === "done" ? (
        <p role="status" className="font-medium">Thank you. We will write when there is news.</p>
      ) : (
        <form onSubmit={onSubmit}>
          <label htmlFor={id} className="field-label">Get news of gatherings by email</label>
          <div className="mt-2 flex flex-wrap gap-2">
            <input id={id} name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="input min-w-0 flex-1 basis-52 rounded-full px-5" />
            <button type="submit" disabled={state === "sending"} className="btn btn-line btn-sm min-h-[3.1rem]">{state === "sending" ? "Sending" : "Sign up"}</button>
          </div>
        </form>
      )}
      <p role="alert" className={error ? "mt-2" : "sr-only"}>{error}</p>
    </div>
  );
}
