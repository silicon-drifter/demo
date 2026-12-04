import { Factory, Palette, ShieldCheck, Truck } from "lucide-react";
import Reveal from "./Reveal";

const features = [
  { icon: Palette, title: "Assorted colour packs", text: "Every pack has 6 to 12 pieces in mixed colours, so you stock the full colour range without heavy dead inventory." },
  { icon: Factory, title: "All designs in ready stock", text: "Every design listed here is kept in stock. You pick, confirm and it goes out, no waiting for production." },
  { icon: ShieldCheck, title: "Fast-moving range", text: "Winter accessories, kids’ clothing sets, socks, gloves, innerwear, belts and printed tote bags, the items shops reorder." },
  { icon: Truck, title: "Dispatch across India", text: "Goods go by transport or courier to your city, with a GST invoice on every order." },
];

export default function Features() {
  return (
    <section id="capacity" className="scroll-mt-16 border-y-2 border-slate-900 bg-slate-100 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">Why Vastramilap</p>
          <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.08] sm:text-5xl">
            Why retailers order from <em className="text-emerald-700">Vastramilap</em>
          </h2>
          <p className="mt-4 max-w-md text-slate-600">Mixed colour packs and ready stock mean you can start small and reorder what sells.</p>
        </Reveal>
        <ul className="divide-y-2 divide-slate-900 border-y-2 border-slate-900">
          {features.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={i * 90}>
                <div className="group grid grid-cols-[auto_1fr_auto] items-start gap-5 py-7 transition-colors hover:bg-amber-100/60 sm:px-3">
                  <span className="font-mono text-sm font-bold text-slate-500">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold leading-snug">{f.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">{f.text}</p>
                  </div>
                  <f.icon className="h-7 w-7 text-slate-900 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125" aria-hidden />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
