const steps = [
  { title: "Send article codes", text: "Add articles to your inquiry list or message us the codes you saw." },
  { title: "Get rate and availability", text: "We reply with the rate list, size run and colour availability, usually the same day." },
  { title: "Confirm and pay advance", text: "Confirm quantity, pay the advance and receive the GST invoice." },
  { title: "Dispatch in 48 hours", text: "Goods go with your transport. LR copy and carton count come on WhatsApp." },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-16 bg-slate-900 py-14 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold sm:text-3xl">How a bulk order works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-emerald-500 pt-4">
              <p className="text-sm font-bold text-emerald-400">Step {i + 1}</p>
              <h3 className="mt-1 font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
