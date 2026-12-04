import { FileText, MessageCircle } from "lucide-react";
import { company, products } from "@/data/catalog";
import { rateListLink } from "@/lib/whatsapp";

export default function Hero() {
  const sample = products.slice(0, 4);

  return (
    <section id="top" className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Direct Factory Wholesale Footwear — Pan-India Bulk Supply
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            We make it, you buy it at factory-gate rate. OEM and private label work taken,
            and confirmed orders leave the factory within 48 hours.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#catalog"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
            >
              <FileText className="h-4 w-4" aria-hidden />
              Browse Wholesale Catalog
            </a>
            <a
              href={rateListLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Get Latest PDF Rate List on WhatsApp
            </a>
          </div>
        </div>

        {/* Carton label, jaisa factory se nikalta hai */}
        <div className="mx-auto w-full max-w-md rounded-md border-2 border-slate-900 bg-white p-5 shadow-[6px_6px_0_0_#0f172a]">
          <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3">
            <div>
              <p className="text-sm font-extrabold text-slate-900">{company.name}</p>
              <p className="text-xs text-slate-500">{company.city}</p>
            </div>
            <span className="rounded bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">Dispatch 48 hrs</span>
          </div>
          <table className="mt-3 w-full text-left text-sm">
            <thead>
              <tr className="text-xs text-slate-500">
                <th className="pb-2 font-semibold">Article</th>
                <th className="pb-2 font-semibold">Size run</th>
                <th className="pb-2 text-right font-semibold">Per carton</th>
              </tr>
            </thead>
            <tbody>
              {sample.map((p) => (
                <tr key={p.code} className="border-t border-dashed border-slate-300">
                  <td className="py-2 font-bold text-slate-900">{p.code}</td>
                  <td className="py-2 text-slate-700">{p.sizeRun}</td>
                  <td className="py-2 text-right text-slate-700">{p.moq.split(" ")[0]} pairs</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 border-t-2 border-slate-900 pt-3 text-xs text-slate-500">
            Sample label. Real rates and stock are shared on WhatsApp.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
        <dl className="grid divide-y divide-slate-200 rounded-md border border-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {company.metrics.map((m) => (
            <div key={m.label} className="px-6 py-5">
              <dt className="text-sm text-slate-500">{m.label}</dt>
              <dd className="mt-1 text-2xl font-extrabold text-slate-900">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
