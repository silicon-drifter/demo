import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/catalog";
import CallbackForm from "./CallbackForm";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-extrabold text-white">{company.name}</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              {company.address}
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              {company.phoneDisplay} (call or WhatsApp)
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              {company.email}
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              {company.hours}
            </li>
          </ul>
          <p className="mt-6 max-w-md rounded-md border border-slate-800 p-4 text-sm leading-relaxed text-slate-400">
            We sell to shops, distributors and retailers only. All sales are billed with GST (GSTIN: {company.gstin}).
            Rates are ex-factory and do not include GST or freight unless written on the invoice.
          </p>
        </div>
        <CallbackForm />
      </div>
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © 2026 {company.name}. {company.city}.
      </div>
    </footer>
  );
}
