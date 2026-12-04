"use client";

import { Check, Plus } from "lucide-react";
import { useInquiry } from "./InquiryProvider";

export default function AddToListButton({ code, className = "" }: { code: string; className?: string }) {
  const { has, toggle } = useInquiry();
  const added = has(code);
  return (
    <button
      type="button"
      onClick={() => toggle(code)}
      aria-pressed={added}
      className={`inline-flex items-center justify-center gap-2 rounded-md border-2 px-4 py-3 text-sm font-bold ${
        added
          ? "border-emerald-700 bg-emerald-50 text-emerald-800"
          : "border-slate-900 bg-white text-slate-900 hover:bg-slate-900 hover:text-white"
      } ${className}`}
    >
      {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
      {added ? "Added to Inquiry List" : "Add to Inquiry List"}
    </button>
  );
}
