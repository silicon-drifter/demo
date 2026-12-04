import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, MessageCircle, Zap } from "lucide-react";
import AddToListButton from "@/components/AddToListButton";
import ProductVisual from "@/components/ProductVisual";
import { categoryLabel, company, getProduct, pitchFor, products, sizeList } from "@/data/catalog";
import { enquiryLink } from "@/lib/whatsapp";

type Params = { params: Promise<{ code: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ code: p.code }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { code } = await params;
  const p = getProduct(code);
  if (!p) return { title: "Article not found" };
  return {
    title: `ART #${p.code} ${p.name} | ${company.name}`,
    description: `${p.name}, ${p.upper} upper, ${p.sole} sole, size run ${p.sizeRun}. MOQ ${p.moq}. Wholesale from ${company.city}.`,
  };
}

export default async function ProductPage({ params }: Params) {
  const { code } = await params;
  const p = getProduct(code);
  if (!p) notFound();

  const StockIcon = p.stock === "In Stock" ? Check : Zap;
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
  const related = products
    .filter((x) => x.code !== p.code)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 4);

  return (
    <main className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm font-semibold text-slate-500">
          <Link href="/" className="hover:text-slate-900">Home</Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <Link href="/#catalog" className="hover:text-slate-900">Catalog</Link>
          <ChevronRight className="h-4 w-4" aria-hidden />
          <span className="text-slate-900">ART #{p.code}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <div
            className="flex items-center justify-center rounded-md border-2 border-slate-900 p-4 shadow-[6px_6px_0_#16130f]"
            style={{ backgroundColor: `${p.tint}22` }}
          >
            <ProductVisual product={p} variant="detail" />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-900 px-2.5 py-1 text-sm font-bold text-white">ART #{p.code}</span>
              <span className="inline-flex items-center gap-1 rounded border border-slate-900 bg-amber-300 px-2.5 py-1 text-sm font-extrabold text-slate-900">
                <StockIcon className="h-3.5 w-3.5" aria-hidden />
                {p.stock}
              </span>
            </div>
            <h1 className="font-display mt-3 text-4xl font-semibold text-slate-900 sm:text-5xl">{p.name}</h1>
            <p className="mt-1 font-semibold text-slate-500">{categoryLabel(p.category)}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-700">{pitchFor(p)}</p>

            <div className="mt-5">
              <p className="text-sm font-bold text-slate-900">Sizes in the run</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {sizeList(p.sizeRun).map((s) => (
                  <li key={s} className="flex h-10 w-10 items-center justify-center rounded border-2 border-slate-900 bg-white text-sm font-extrabold">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={enquiryLink(p)}
                target="_blank"
                rel="noopener noreferrer"
                className="hard inline-flex flex-1 items-center justify-center gap-2 rounded-md border-2 border-slate-900 bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Enquire Bulk Rate on WhatsApp
              </a>
              <AddToListButton code={p.code} />
            </div>

            <dl className="mt-7 divide-y divide-slate-200 rounded-md border-2 border-slate-900 bg-white text-sm">
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[120px_1fr] gap-3 px-4 py-2.5">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-bold text-slate-900">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <section className="mt-14" aria-labelledby="more">
          <h2 id="more" className="text-2xl font-black text-slate-900">
            More from {p.category === related[0]?.category ? categoryLabel(p.category) : "the catalog"}
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.code}
                href={`/product/${r.code}`}
                className="overflow-hidden rounded-md border-2 border-slate-900 bg-white transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#16130f]"
              >
                <div className="border-b-2 border-slate-900" style={{ backgroundColor: `${r.tint}22` }}>
                  <ProductVisual product={r} variant="mini" />
                </div>
                <div className="p-3">
                  <p className="text-xs font-bold text-slate-500">ART #{r.code}</p>
                  <p className="text-sm font-extrabold leading-snug text-slate-900">{r.name}</p>
                  <p className="mt-1 text-xs text-slate-600">MOQ {r.moq}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
