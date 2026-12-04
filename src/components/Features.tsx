import { Factory, Palette, ShieldCheck, Truck } from "lucide-react";

const features = [
  {
    icon: Factory,
    title: "Moulding and stitching under one roof",
    text: "Sole moulding, upper stitching and finishing happen in our own unit, so the rate you get has no middleman in it.",
  },
  {
    icon: Palette,
    title: "Your brand on shoe and box",
    text: "Private label work: your name on the insole, sole and carton. Box design and barcode stickers can be matched to your existing line.",
  },
  {
    icon: ShieldCheck,
    title: "Checked before it is packed",
    text: "Pairs are checked for sole bonding, stitching and size marking before cartons are sealed. Defective cartons are not sent out.",
  },
  {
    icon: Truck,
    title: "Transport and GST bill",
    text: "We book with the transport you use anywhere in India. Every order goes with a proper GST invoice and LR copy on WhatsApp.",
  },
];

export default function Features() {
  return (
    <section id="capacity" className="scroll-mt-16 bg-slate-50 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Why shops reorder from us</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          Capacity of 50,000+ pairs a month means a repeat order does not wait in a queue.
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-lg border border-slate-200 bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-900 text-white">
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
