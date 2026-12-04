"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import type { Product } from "@/data/catalog";
import { bulkLink } from "@/lib/whatsapp";

type Props = {
  open: boolean;
  items: Product[];
  onRemove: (code: string) => void;
  onClear: () => void;
  onClose: () => void;
};

export default function InquiryDrawer({ open, items, onRemove, onClear, onClose }: Props) {
  const [firm, setFirm] = useState("");
  const [city, setCity] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const ready = firm.trim().length > 1 && city.trim().length > 1;

  const send = () => {
    if (!ready) return;
    window.open(bulkLink(items, firm.trim(), city.trim(), note), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Bulk inquiry list"
        onClick={(e) => e.stopPropagation()}
        className="drawer-in flex h-full w-full max-w-md flex-col bg-white"
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            Inquiry List ({items.length})
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="divide-y divide-slate-100 rounded-md border border-slate-200">
            {items.map((p) => (
              <li key={p.code} className="flex items-start justify-between gap-3 p-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">ART #{p.code}</p>
                  <p className="text-sm text-slate-600">{p.name}</p>
                  <p className="text-xs text-slate-500">MOQ {p.moq}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(p.code)}
                  aria-label={`Remove ${p.code}`}
                  className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={onClear} className="mt-2 text-sm font-semibold text-slate-500 underline hover:text-slate-800">
            Clear list
          </button>

          <div className="mt-5 space-y-4">
            <label className="block text-sm font-semibold text-slate-700">
              Shop / Firm name
              <input
                value={firm}
                onChange={(e) => setFirm(e.target.value)}
                autoComplete="organization"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-600"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              City
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                autoComplete="address-level2"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-600"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Anything else (optional)
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                placeholder="Colours, quantity, own brand, delivery city"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm font-normal outline-none focus:border-emerald-600"
              />
            </label>
          </div>
        </div>

        <div className="border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={send}
            disabled={!ready}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Send Bulk Inquiry on WhatsApp
          </button>
          {!ready && <p className="mt-2 text-center text-xs text-slate-500">Enter firm name and city to send.</p>}
        </div>
      </aside>
    </div>
  );
}
