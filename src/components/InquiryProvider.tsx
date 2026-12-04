"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { products } from "@/data/catalog";
import InquiryDrawer from "./InquiryDrawer";

type Ctx = {
  count: number;
  has: (code: string) => boolean;
  toggle: (code: string) => void;
  openDrawer: () => void;
};

const InquiryContext = createContext<Ctx | null>(null);

export function useInquiry(): Ctx {
  const c = useContext(InquiryContext);
  if (!c) throw new Error("useInquiry must be used inside InquiryProvider");
  return c;
}

export default function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const toggle = useCallback(
    (code: string) =>
      setSelected((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code])),
    [],
  );
  const closeDrawer = useCallback(() => setOpen(false), []);
  const clear = useCallback(() => setSelected([]), []);

  const items = products.filter((p) => selected.includes(p.code));

  const value = useMemo<Ctx>(
    () => ({
      count: selected.length,
      has: (code) => selected.includes(code),
      toggle,
      openDrawer: () => setOpen(true),
    }),
    [selected, toggle],
  );

  return (
    <InquiryContext.Provider value={value}>
      {children}

      {items.length > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-md border-2 border-slate-900 bg-amber-300 px-4 py-3 shadow-[5px_5px_0_#0f172a]">
          <span className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {items.length} {items.length === 1 ? "Article" : "Articles"} Selected
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-md border-2 border-slate-900 bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
          >
            Review and Send
          </button>
        </div>
      )}

      <InquiryDrawer
        open={open && items.length > 0}
        items={items}
        onRemove={toggle}
        onClear={clear}
        onClose={closeDrawer}
      />
    </InquiryContext.Provider>
  );
}
