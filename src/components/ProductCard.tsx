"use client";

import Link from "next/link";
import { Check, Eye, MessageCircle, Plus, Zap } from "lucide-react";
import { categoryLabel, type Product } from "@/data/catalog";
import { enquiryLink } from "@/lib/whatsapp";
import ProductVisual from "./ProductVisual";
import { useInquiry } from "./InquiryProvider";

export default function ProductCard({ product, onSpecs, index = 0 }: { product: Product; onSpecs: () => void; index?: number }) {
  const { has, toggle } = useInquiry();
  const added = has(product.code);
  const StockIcon = product.stock === "In Stock" ? Check : Zap;
  const specs: [string, string][] = [
    ["Upper", product.upper],
    ["Sole", product.sole],
    ["Size run", product.sizeRun],
    ["Colours", `${product.colors} options`],
    ["MOQ", product.moq],
  ];

  return (
    <article className="fade-up group flex flex-col overflow-hidden rounded-md border-2 border-slate-900 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0_#16130f]" style={{ animationDelay: `${index * 60}ms` }}>
      <Link
        href={`/product/${product.code}`}
        className="relative block border-b-2 border-slate-900"
        style={{ backgroundColor: `${product.tint}22` }}
        aria-label={`Open ${product.name}`}
      >
        <span className="absolute left-3 top-3 z-10 rounded bg-slate-900 px-2 py-1 text-xs font-bold text-white">
          ART #{product.code}
        </span>
        <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded border border-slate-900 bg-amber-300 px-2 py-1 text-xs font-extrabold text-slate-900">
          <StockIcon className="h-3 w-3" aria-hidden />
          {product.stock}
        </span>
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 ease-out group-hover:scale-110">
            <ProductVisual product={product} variant="card" />
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-extrabold leading-snug text-slate-900">
          <Link href={`/product/${product.code}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-slate-500">{categoryLabel(product.category)}</p>

        <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200 text-sm">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-1.5">
              <dt className="text-slate-500">{k}</dt>
              <dd className="text-right font-bold text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={enquiryLink(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="hard col-span-3 inline-flex items-center justify-center gap-2 rounded-md border-2 border-slate-900 bg-emerald-600 px-3 py-2.5 text-sm font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Enquire Bulk Rate on WhatsApp
          </a>
          <button
            type="button"
            onClick={onSpecs}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-slate-300 px-2 py-2 text-[13px] font-bold text-slate-700 hover:border-slate-900"
          >
            <Eye className="h-4 w-4" aria-hidden />
            View Specs
          </button>
          <button
            type="button"
            onClick={() => toggle(product.code)}
            aria-pressed={added}
            className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-md border-2 px-2 py-2 text-[13px] font-bold ${
              added
                ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                : "border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white"
            }`}
          >
            {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            {added ? "Added to Inquiry List" : "Add to Inquiry List"}
          </button>
        </div>
      </div>
    </article>
  );
}
