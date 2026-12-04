import { MessageCircle } from "lucide-react";
import { rateListLink } from "@/lib/whatsapp";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section className="bg-[#c8975a] py-16">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
        <h2 className="font-display max-w-2xl text-4xl font-semibold leading-[1.08] text-slate-950 sm:text-5xl">
          Send us your article codes. <em>Rates reach you the same day.</em>
        </h2>
        <a href={rateListLink()} target="_blank" rel="noopener noreferrer" className="hard inline-flex shrink-0 items-center gap-2.5 rounded-md border-2 border-slate-900 bg-white px-7 py-4 text-base font-extrabold text-slate-900">
          <MessageCircle className="h-5 w-5 text-emerald-600" aria-hidden />
          Start on WhatsApp
        </a>
      </Reveal>
    </section>
  );
}
