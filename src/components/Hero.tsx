import { FileText, MessageCircle } from "lucide-react";
import { company, products } from "@/data/catalog";
import { rateListLink } from "@/lib/whatsapp";

export default function Hero() {
  const sample = products.slice(0, 4);

  return (
    <section id="top" className="bg-slate-950 text-white">
      <div className="grid-bg">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-10 pt-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pt-20">
          <div>
            <h1 className="text-4xl font-black leading-[1.05] sm:text-5xl lg:text-6xl">
              Wholesale Winter Accessories and Kids Wear — Ready Stock, Pan-India Supply
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {company.name} supplies fast-moving winter accessories, kids’ clothing sets, socks, gloves, innerwear, belts and
              printed tote bags. Every pack has assorted colours, and all listed designs ship from ready stock.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#catalog"
                className="hard-w inline-flex items-center justify-center gap-2 rounded-md border-2 border-white bg-white px-5 py-3 text-sm font-extrabold text-slate-900"
              >
                <FileText className="h-4 w-4" aria-hidden />
                Browse Wholesale Catalog
              </a>
              <a
                href={rateListLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="hard-w inline-flex items-center justify-center gap-2 rounded-md border-2 border-white bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Get Latest PDF Rate List on WhatsApp
              </a>
            </div>
          </div>

          {/* Kraft carton par chipka hua label */}
          <div className="relative mx-auto w-full max-w-md -rotate-2 rounded-sm bg-[#c8975a] p-5 shadow-[8px_8px_0_rgba(0,0,0,0.5)]">
            <span className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-1 bg-amber-100/80" aria-hidden />
            <div className="rounded-sm bg-white p-4 text-slate-900">
              <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3">
                <div>
                  <p className="text-sm font-black">{company.name}</p>
                  <p className="text-xs text-slate-500">{company.city}</p>
                </div>
                <span className="rounded border border-slate-900 bg-amber-300 px-2 py-1 text-xs font-extrabold">Ready stock</span>
              </div>
              <table className="mt-3 w-full text-left text-sm">
                <thead>
                  <tr className="text-xs text-slate-500">
                    <th className="pb-2 font-semibold">Article</th>
                    <th className="pb-2 font-semibold">Colours</th>
                    <th className="pb-2 text-right font-semibold">Per pack</th>
                  </tr>
                </thead>
                <tbody>
                  {sample.map((p) => (
                    <tr key={p.code} className="border-t border-dashed border-slate-300">
                      <td className="py-2 font-extrabold">{p.code}</td>
                      <td className="py-2">{p.colors} assorted</td>
                      <td className="py-2 text-right">6 to 12 pcs</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 border-t-2 border-slate-900 pt-2 text-xs text-slate-500">
                Sample label. Real rates and stock come on WhatsApp.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-14 pt-6 sm:px-6">
          <dl className="grid gap-6 sm:grid-cols-3">
            {company.metrics.map((m) => (
              <div key={m.label} className="border-t-4 border-emerald-500 pt-3">
                <dd className="text-4xl font-black sm:text-5xl">{m.value}</dd>
                <dt className="mt-1 text-sm font-semibold text-slate-300">{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="tape" aria-hidden />
    </section>
  );
}
