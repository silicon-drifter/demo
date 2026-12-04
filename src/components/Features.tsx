import { Factory, Palette, ShieldCheck, Truck } from "lucide-react";

const features = [
  { icon: Palette, title: "Assorted colour packs", text: "Every pack has 6 to 12 pieces in mixed colours, so you stock the full colour range without heavy dead inventory." },
  { icon: Factory, title: "All designs in ready stock", text: "Every design listed here is kept in stock. You pick, confirm and it goes out, no waiting for production." },
  { icon: ShieldCheck, title: "Fast-moving range", text: "Winter accessories, kids’ clothing sets, socks, gloves, innerwear, belts and printed tote bags, the items shops reorder." },
  { icon: Truck, title: "Dispatch across India", text: "Goods go by transport or courier to your city, with a GST invoice on every order." },
];

export default function Features() {
  return (
    <section id="capacity" className="scroll-mt-16 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-black text-slate-900 sm:text-4xl">Why retailers order from Vastramilap</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Mixed colour packs and ready stock mean you can start small and reorder what sells.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-md border-2 border-slate-900 bg-slate-50 p-5 shadow-[5px_5px_0_#0f172a]">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-slate-900 text-amber-300">
                <f.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-4 font-extrabold leading-snug text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
