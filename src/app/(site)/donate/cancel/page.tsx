import Link from "next/link";
import SheetButton from "@/components/ui/SheetButton";

export default function DonateCancelPage() {
  return (
    <div>
      <h1 className="display d1 text-[clamp(3rem,7.6vw,8rem)]">No payment was made</h1>
      <p className="lead mt-6 max-w-[44ch]">You left before paying, so your card was not charged. You can start again whenever you like.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <SheetButton sheet="donate" className="btn btn-give">Start again</SheetButton>
        <Link href="/" className="btn btn-line">Back to home</Link>
      </div>
    </div>
  );
}
