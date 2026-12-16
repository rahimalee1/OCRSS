"use client";

import type { ReactNode } from "react";
import { useSheet, type SheetName } from "@/app/context/donationContext";

/** Opens the donate, volunteer or membership form from anywhere. */
export default function SheetButton({ sheet, className, children }: { sheet: SheetName; className?: string; children: ReactNode }) {
  const { open } = useSheet();
  return (
    <button type="button" aria-haspopup="dialog" className={className} onClick={() => open(sheet)}>
      {children}
    </button>
  );
}
