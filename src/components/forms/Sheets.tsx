"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useSheet, type SheetName } from "@/app/context/donationContext";
import Icon from "@/components/ui/Icon";
import DonationForm from "./DonationForm";
import MembershipForm from "./MembershipForm";
import VolunteerForm from "./VolunteerForm";

const COPY: Record<SheetName, [title: string, text: string]> = {
  donate: ["Make a gift", "Your donation supports settlement help, classes and community gatherings for newcomers in British Columbia."],
  volunteer: ["Volunteer with us", "It takes about three minutes. Only your name and email are required, so fill in what you can."],
  member: ["Become a member", "Members stand with Oromo refugees, immigrants and newcomers, and help build the community around them."],
};

export default function Sheets() {
  const { sheet, amount, close } = useSheet();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !sheet) return;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (dialog.open) dialog.close();
    };
  }, [sheet]);

  const onBackdrop = (e: MouseEvent) => {
    if (e.target === ref.current) close();
  };

  return (
    <dialog ref={ref} className="sheet" aria-labelledby="sheet-title" onClose={close} onMouseDown={onBackdrop}>
      {sheet && (
        <div>
          <button type="button" className="sheet-close" onClick={close} aria-label="Close">
            <Icon name="close" />
          </button>
          <div className="p-6 sm:p-10">
            <h2 id="sheet-title" className="display d3 pr-12">{COPY[sheet][0]}</h2>
            <p className="soft mt-3 mb-8 max-w-prose">{COPY[sheet][1]}</p>
            {sheet === "donate" && <DonationForm initialAmount={amount} />}
            {sheet === "volunteer" && <VolunteerForm onDone={close} />}
            {sheet === "member" && <MembershipForm onDone={close} />}
          </div>
        </div>
      )}
    </dialog>
  );
}
