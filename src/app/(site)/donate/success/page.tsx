"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import Mark from "@/components/brand/Mark";

function Result() {
  const sessionId = useSearchParams().get("session_id");
  const router = useRouter();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [gift, setGift] = useState({ name: "", amount: "" });

  useEffect(() => {
    if (!sessionId) {
      router.replace("/");
      return;
    }
    fetch(`/api/stripe/session?session_id=${encodeURIComponent(sessionId)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setGift({ name: data.firstName || "", amount: data.amount || "" });
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, [sessionId, router]);

  if (status === "loading") return <p role="status" className="display d3">Confirming your donation</p>;

  if (status === "error") {
    return (
      <div>
        <h1 className="display d1 text-[clamp(3rem,7.6vw,8rem)]">We could not confirm this</h1>
        <p className="lead mt-6 max-w-[46ch]">If your card was charged, please contact us and we will sort it out with you.</p>
        <Link href="/contact" className="btn btn-solid mt-8">Contact us</Link>
      </div>
    );
  }

  return (
    <div>
      <Mark className="mb-8 h-24 w-auto" />
      <h1 className="display d1 text-[clamp(3rem,7.6vw,8rem)]">Thank you{gift.name ? `, ${gift.name}` : ""}</h1>
      <p className="lead mt-6 max-w-[46ch]">
        We received your donation{gift.amount ? ` of $${gift.amount} CAD` : ""}, and a confirmation is on its way to your
        email. It will help newcomers in British Columbia settle, learn and come together.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/blog" className="btn btn-solid">Read our stories</Link>
        <Link href="/" className="btn btn-line">Back to home</Link>
      </div>
    </div>
  );
}

export default function DonateSuccessPage() {
  return (
    <Suspense fallback={<p className="display d3">Confirming your donation</p>}>
      <Result />
    </Suspense>
  );
}
