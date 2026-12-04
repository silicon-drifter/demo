const steps = [
  { title: "Send article codes", text: "Add articles to your inquiry list or message us the codes you saw." },
  { title: "Get rate and pack details", text: "We reply with the rate, pieces per pack and colour assortment, usually the same day." },
  { title: "Confirm and pay advance", text: "Confirm quantity, pay the advance and receive the GST invoice." },
  { title: "Dispatch from ready stock", text: "Goods go by transport or courier. LR or tracking details come on WhatsApp." },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-16 bg-slate-950 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-3xl font-black sm:text-4xl">How a bulk order works</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-amber-300 pt-4">
              <p className="text-4xl font-black text-amber-300">{i + 1}</p>
              <h3 className="mt-1 font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="tape mt-16" aria-hidden />
    </section>
  );
}
