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
    <article className="fade-up group flex min-w-0 flex-col overflow-hidden rounded-md border-2 border-slate-900 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0_#16130f]" style={{ animationDelay: `${index * 60}ms` }}>
      <Link
        href={`/product/${product.code}`}
        className="relative block border-b-2 border-slate-900"
        style={{ backgroundColor: `${product.tint}22` }}
        aria-label={`Open ${product.name}`}
      >
        <span className="absolute left-1.5 top-1.5 z-10 max-w-[55%] truncate rounded bg-slate-900 px-1.5 py-1 text-[9px] font-bold text-white sm:left-3 sm:top-3 sm:max-w-none sm:px-2 sm:text-xs">
          ART #{product.code}
        </span>
        <span className="absolute right-1.5 top-1.5 z-10 inline-flex items-center gap-1 rounded border border-slate-900 bg-amber-300 px-1 py-1 text-[10px] font-extrabold text-slate-900 sm:right-3 sm:top-3 sm:px-2 sm:text-xs">
          <StockIcon className="h-3 w-3" aria-hidden />
          <span className="hidden sm:inline">{product.stock}</span>
        </span>
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 ease-out group-hover:scale-110">
            <ProductVisual product={product} variant="card" />
          </div>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <h3 className="line-clamp-2 min-h-8 text-xs font-extrabold leading-4 text-slate-900 sm:min-h-0 sm:text-base sm:leading-snug">
          <Link href={`/product/${product.code}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-0.5 hidden text-xs text-slate-500 sm:block sm:text-sm">{categoryLabel(product.category)}</p>

        <dl className="mt-2 grid grid-cols-3 divide-x divide-slate-200 border-y border-slate-200 py-1.5 text-[9px] sm:hidden">
          {specs.slice(0, 3).map(([k, v]) => (
            <div key={k} className="min-w-0 px-1 text-center">
              <dt className="truncate text-slate-500">{k}</dt>
              <dd className="mt-0.5 line-clamp-2 break-words font-bold leading-3 text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-3 hidden divide-y divide-slate-200 border-y border-slate-200 text-sm sm:block">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-1.5 py-1.5 sm:gap-3">
              <dt className="text-slate-500">{k}</dt>
              <dd className="min-w-0 break-words text-right font-bold text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2">
          <a
            href={enquiryLink(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="hard col-span-3 inline-flex items-center justify-center gap-1.5 rounded-md border-2 border-slate-900 bg-emerald-600 px-1.5 py-2 text-[11px] font-extrabold text-white sm:gap-2 sm:px-3 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            <span className="sm:hidden">WhatsApp Rate</span>
            <span className="hidden sm:inline">Enquire Bulk Rate on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onSpecs}
            className="inline-flex items-center justify-center gap-1 rounded-md border-2 border-slate-300 px-1 py-2 text-[10px] font-bold text-slate-700 hover:border-slate-900 sm:gap-1.5 sm:px-2 sm:text-[13px]"
          >
            <Eye className="h-4 w-4" aria-hidden />
            <span className="sm:hidden">Specs</span>
            <span className="hidden sm:inline">View Specs</span>
          </button>
          <button
            type="button"
            onClick={() => toggle(product.code)}
            aria-pressed={added}
            className={`col-span-2 inline-flex items-center justify-center gap-1 rounded-md border-2 px-1 py-2 text-[10px] font-bold sm:gap-1.5 sm:px-2 sm:text-[13px] ${
              added
                ? "border-emerald-700 bg-emerald-50 text-emerald-800"
                : "border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white"
            }`}
          >
            {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            <span className="sm:hidden">{added ? "Added" : "Add"}</span>
            <span className="hidden sm:inline">{added ? "Added to Inquiry List" : "Add to Inquiry List"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
