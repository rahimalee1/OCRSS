"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

export type SheetName = "donate" | "volunteer" | "member";

interface SheetContextType {
  sheet: SheetName | null;
  /** Amount carried from the donation section into the donation form. */
  amount: string;
  open: (name: SheetName, amount?: string) => void;
  close: () => void;
}

const SheetContext = createContext<SheetContextType | null>(null);

/** Which form (donate, volunteer, member) is open, shared by every button on the site. */
export function DonationProvider({ children }: { children: ReactNode }) {
  const [sheet, setSheet] = useState<SheetName | null>(null);
  const [amount, setAmount] = useState("");
  const open = useCallback((name: SheetName, value = "") => {
    setAmount(value);
    setSheet(name);
  }, []);
  const close = useCallback(() => setSheet(null), []);
  const value = useMemo(() => ({ sheet, amount, open, close }), [sheet, amount, open, close]);
  return <SheetContext.Provider value={value}>{children}</SheetContext.Provider>;
}

export function useSheet() {
  const ctx = useContext(SheetContext);
  if (!ctx) throw new Error("useSheet must be used inside DonationProvider");
  return ctx;
}
