import { Check, Eye, MessageCircle, Plus, Zap } from "lucide-react";
import { categoryLabel, type Product } from "@/data/catalog";
import { enquiryLink } from "@/lib/whatsapp";
import ProductIllustration from "./ProductIllustration";

type Props = {
  product: Product;
  selected: boolean;
  onToggle: () => void;
  onSpecs: () => void;
};

export default function ProductCard({ product, selected, onToggle, onSpecs }: Props) {
  const StockIcon = product.stock === "In Stock" ? Check : Zap;
  const specs: [string, string][] = [
    ["Upper", product.upper],
    ["Sole", product.sole],
    ["Size run", product.sizeRun],
    ["Colours", `${product.colors} options`],
    ["MOQ", product.moq],
  ];

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="relative px-4 pb-3 pt-12" style={{ backgroundColor: `${product.tint}1a` }}>
        <span className="absolute left-3 top-3 rounded bg-slate-900 px-2 py-1 text-xs font-bold text-white">
          ART #{product.code}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">
          <StockIcon className="h-3 w-3" aria-hidden />
          {product.stock}
        </span>
        <ProductIllustration kind={product.kind} color={product.tint} className="mx-auto h-28 w-full max-w-[220px]" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-extrabold leading-snug text-slate-900">{product.name}</h3>
        <p className="mt-0.5 text-sm text-slate-500">{categoryLabel(product.category)}</p>

        <dl className="mt-3 divide-y divide-slate-100 border-y border-slate-100 text-sm">
          {specs.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 py-1.5">
              <dt className="text-slate-500">{k}</dt>
              <dd className="text-right font-semibold text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={enquiryLink(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-3 inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-3 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Enquire Bulk Rate on WhatsApp
          </a>
          <button
            type="button"
            onClick={onSpecs}
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-300 px-2 py-2 text-[13px] font-bold text-slate-700 hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" aria-hidden />
            View Specs
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={selected}
            className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-[13px] font-bold ${
              selected
                ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                : "border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white"
            }`}
          >
            {selected ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
            {selected ? "Added to Inquiry List" : "Add to Inquiry List"}
          </button>
        </div>
      </div>
    </article>
  );
}
