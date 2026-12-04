"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Search, ShoppingBag } from "lucide-react";
import { categories, products, type CategoryId, type Product } from "@/data/catalog";
import { rateListLink } from "@/lib/whatsapp";
import InquiryDrawer from "./InquiryDrawer";
import ProductCard from "./ProductCard";
import SpecsModal from "./SpecsModal";

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export default function Catalog() {
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [specsFor, setSpecsFor] = useState<Product | null>(null);

  const visible = useMemo(() => {
    const q = normalise(query);
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return normalise(`${p.code} ${p.name} ${p.upper} ${p.sole}`).includes(q);
    });
  }, [category, query]);

  const selectedProducts = products.filter((p) => selected.includes(p.code));
  const drawerShown = drawerOpen && selectedProducts.length > 0;

  const toggle = (code: string) =>
    setSelected((prev) => (prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]));

  return (
    <section id="catalog" className="scroll-mt-16 bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Wholesale Catalog</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Pick the articles you want, add them to your inquiry list and send everything in one WhatsApp message.
          Rates are shared on WhatsApp, not on the website.
        </p>

        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Categories">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={category === c.id}
                onClick={() => setCategory(c.id)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold ${
                  category === c.id
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-300 bg-white text-slate-700 hover:border-slate-500"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <label className="relative block w-full lg:max-w-xs">
            <span className="sr-only">Search by article code or keyword</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Article code, e.g. VF-104"
              className="w-full rounded-md border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-600"
            />
          </label>
        </div>

        {visible.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard
                key={p.code}
                product={p}
                selected={selected.includes(p.code)}
                onToggle={() => toggle(p.code)}
                onSpecs={() => setSpecsFor(p)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="font-bold text-slate-900">{`No article found for "${query}".`}</p>
            <p className="mt-1 text-sm text-slate-600">
              Check the article code, or ask us on WhatsApp. This page shows only a part of our 150+ articles.
            </p>
            <a
              href={rateListLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Ask on WhatsApp
            </a>
          </div>
        )}
      </div>

      {selectedProducts.length > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-lg bg-slate-900 px-4 py-3 text-white shadow-lg">
          <span className="flex items-center gap-2 text-sm font-bold">
            <ShoppingBag className="h-5 w-5" aria-hidden />
            {selectedProducts.length} {selectedProducts.length === 1 ? "Article" : "Articles"} Selected
          </span>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-bold hover:bg-emerald-700"
          >
            Review and Send
          </button>
        </div>
      )}

      <InquiryDrawer
        open={drawerShown}
        items={selectedProducts}
        onRemove={toggle}
        onClear={() => setSelected([])}
        onClose={() => setDrawerOpen(false)}
      />

      {specsFor && (
        <SpecsModal
          product={specsFor}
          inList={selected.includes(specsFor.code)}
          onToggle={() => toggle(specsFor.code)}
          onClose={() => setSpecsFor(null)}
        />
      )}
    </section>
  );
}
