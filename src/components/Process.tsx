import Reveal from "./Reveal";

const steps = [
  { title: "Send article codes", text: "Add articles to your inquiry list or message us the codes you saw." },
  { title: "Get rate and pack details", text: "We reply with the rate, pieces per pack and colour assortment, usually the same day." },
  { title: "Confirm and pay advance", text: "Confirm quantity, pay the advance and receive the GST invoice." },
  { title: "Dispatch from ready stock", text: "Goods go by transport or courier. LR or tracking details come on WhatsApp." },
];

export default function Process() {
  return (
    <section id="process" className="grid-bg scroll-mt-16 bg-slate-950 pt-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300">Bulk process</p>
          <h2 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">How a bulk order works</h2>
        </Reveal>
        <Reveal className="mt-14">
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            <span className="draw-line absolute left-0 right-0 top-6 hidden h-0.5 bg-amber-300/70 lg:block" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-300 bg-slate-950 font-display text-xl font-semibold text-amber-300">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-300">{s.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
      <div className="tape mt-20" aria-hidden />
    </section>
  );
}
