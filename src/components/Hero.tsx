import { FileText, MessageCircle } from "lucide-react";
import { company, products } from "@/data/catalog";
import { rateListLink } from "@/lib/whatsapp";
import { Counter } from "./Reveal";

const HEADLINE = "Wholesale Winter Accessories and Kids Wear — Ready Stock, Pan-India Supply".split(" ");
const ACCENT = new Set(["Ready", "Stock,"]);
const TICKER = ["Ready stock", "Assorted colour packs", "GST invoice on every order", "Dispatch across India", "6 to 12 pcs per pack", "Reorder what sells"];

export default function Hero() {
  const sample = products.slice(0, 4);

  return (
    <section id="top" className="bg-slate-950 text-white">
      <div className="grid-bg glow overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-12 pt-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pt-24">
          <div>
            <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-bold tracking-wide text-slate-200">
              <span className="dot-live h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
              Ready stock · {company.city}
            </p>
            <h1 className="font-display mt-6 text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              {HEADLINE.map((w, i) => (
                <span key={i}>
                  <span className="word-wrap">
                    <span className={`word ${ACCENT.has(w) ? "italic text-amber-300" : ""}`} style={{ animationDelay: `${150 + i * 75}ms` }}>
                      {w}
                    </span>
                  </span>{" "}
                </span>
              ))}
            </h1>
            <p className="fade-up mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg" style={{ animationDelay: "900ms" }}>
              {company.name} supplies fast-moving winter accessories, kids’ clothing sets, socks, gloves, innerwear, belts and
              printed tote bags. Every pack has assorted colours, and all listed designs ship from ready stock.
            </p>
            <div className="fade-up mt-9 flex flex-col gap-4 sm:flex-row" style={{ animationDelay: "1050ms" }}>
              <a href="#catalog" className="hard-w inline-flex items-center justify-center gap-2 rounded-md border-2 border-white bg-white px-6 py-3.5 text-sm font-extrabold text-slate-900">
                <FileText className="h-4 w-4" aria-hidden />
                Browse Wholesale Catalog
              </a>
              <a href={rateListLink()} target="_blank" rel="noopener noreferrer" className="hard-w inline-flex items-center justify-center gap-2 rounded-md border-2 border-white bg-emerald-600 px-6 py-3.5 text-sm font-extrabold text-white">
                <MessageCircle className="h-4 w-4" aria-hidden />
                Get Latest PDF Rate List on WhatsApp
              </a>
            </div>
          </div>

          {/* Kraft carton label, halka tairta hua, ghoomti stamp ke saath */}
          <div className="fade-up relative mx-auto w-full max-w-md" style={{ animationDelay: "500ms" }}>
            <div className="float-y relative rounded-sm bg-[#c8975a] p-5 shadow-[10px_10px_0_rgba(0,0,0,0.5)]">
              <span className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-1 bg-amber-100/80" aria-hidden />
              <svg viewBox="0 0 120 120" className="spin-slow absolute -right-6 -top-10 z-10 h-24 w-24 text-amber-300" aria-hidden>
                <defs><path id="stamp" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
                <circle cx="60" cy="60" r="57" fill="#16130f" stroke="currentColor" strokeWidth="2" />
                <text fontSize="10" fontWeight="800" fill="currentColor">
                  <textPath href="#stamp" textLength="270">READY STOCK • PAN INDIA • DISPATCH • </textPath>
                </text>
              </svg>
              <div className="rounded-sm bg-white p-4 text-slate-900">
                <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3">
                  <div>
                    <p className="font-display text-lg font-semibold leading-none">{company.name}</p>
                    <p className="mt-1 text-xs text-slate-500">{company.city}</p>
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
                    {sample.map((p, i) => (
                      <tr key={p.code} className="fade-up border-t border-dashed border-slate-300" style={{ animationDelay: `${1100 + i * 140}ms` }}>
                        <td className="py-2 font-mono font-bold">{p.code}</td>
                        <td className="py-2">{p.colors} assorted</td>
                        <td className="py-2 text-right">6 to 12 pcs</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-3 flex items-end justify-between border-t-2 border-slate-900 pt-2">
                  <p className="text-xs text-slate-500">Sample label. Real rates and stock come on WhatsApp.</p>
                  <span className="h-6 w-16 shrink-0" style={{ background: "repeating-linear-gradient(90deg,#16130f 0 2px,transparent 2px 4px,#16130f 4px 5px,transparent 5px 8px)" }} aria-hidden />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6">
          <dl className="grid gap-8 sm:grid-cols-3">
            {company.metrics.map((m, i) => (
              <div key={m.label} className="fade-up border-t-2 border-white/25 pt-4" style={{ animationDelay: `${1300 + i * 120}ms` }}>
                <dd className="font-display text-5xl font-semibold text-amber-300 sm:text-6xl"><Counter value={m.value} /></dd>
                <dt className="mt-1 text-sm font-semibold text-slate-300">{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="overflow-hidden border-y-2 border-slate-900 bg-amber-300 py-3 text-slate-900" aria-hidden>
        <div className="marquee">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex shrink-0 items-center gap-6 pr-6 text-sm font-extrabold uppercase tracking-wider">
              {t}
              <span className="text-lg leading-none">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
