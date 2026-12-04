"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Check, MessageCircle, Plus, X } from "lucide-react";
import { categoryLabel, type Product } from "@/data/catalog";
import { enquiryLink } from "@/lib/whatsapp";
import ProductVisual from "./ProductVisual";

type Props = {
  product: Product;
  inList: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function SpecsModal({ product: p, inList, onToggle, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const rows: [string, string][] = [
    ["Article code", `ART #${p.code}`],
    ["Category", categoryLabel(p.category)],
    ["Upper", p.upper],
    ["Sole", p.sole],
    ["Insole", p.insole],
    ["Size run", `${p.sizeRun} (${p.sizeNote})`],
    ["Colours", p.colorNames.join(", ")],
    ["MOQ", p.moq],
    ["Packing", p.packing],
    ["Dispatch", "Ready stock, quick dispatch across India"],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Specs for ${p.name}`}
        onClick={(e) => e.stopPropagation()}
        className="modal-in max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-xl bg-white sm:rounded-xl"
      >
        <div className="relative" style={{ backgroundColor: `${p.tint}1a` }}>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 z-10 rounded-md bg-white p-1.5 text-slate-700 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
          <ProductVisual product={p} variant="modal" />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-extrabold text-slate-900">{p.name}</h3>
          <Link href={`/product/${p.code}`} className="mt-1 inline-block text-sm font-bold text-emerald-700 underline">
            Open full product page
          </Link>
          <dl className="mt-4 divide-y divide-slate-100 border-y border-slate-100 text-sm">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-3 py-2">
                <dt className="text-slate-500">{k}</dt>
                <dd className="font-semibold text-slate-800">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <a
              href={enquiryLink(p)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Enquire Bulk Rate on WhatsApp
            </a>
            <button
              type="button"
              onClick={onToggle}
              className={`inline-flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-bold ${
                inList ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-slate-900 text-slate-900 hover:bg-slate-50"
              }`}
            >
              {inList ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
              {inList ? "Added" : "Add to Inquiry List"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
