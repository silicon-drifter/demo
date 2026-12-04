"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { callbackLink } from "@/lib/whatsapp";

const needs = ["Ready stock articles", "Winter accessories", "Kids clothing sets", "Rate list only", "Something else"];

export default function CallbackForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [need, setNeed] = useState(needs[0]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(callbackLink(name.trim(), phone.trim(), city.trim(), need), "_blank", "noopener,noreferrer");
  };

  const field =
    "mt-1 w-full rounded-md border border-slate-600 bg-slate-800 px-3 py-2.5 text-sm font-normal text-white outline-none focus:border-emerald-500";

  return (
    <form onSubmit={submit} className="space-y-4 rounded-lg border border-slate-700 bg-slate-900 p-5">
      <h3 className="text-lg font-extrabold text-white">Request a callback</h3>
      <label className="block text-sm font-semibold text-slate-200">
        Your name
        <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-200">
          Mobile number
          <input
            required
            type="tel"
            inputMode="numeric"
            pattern="[0-9+ ]{10,15}"
            title="Enter a 10 digit mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            className={field}
          />
        </label>
        <label className="block text-sm font-semibold text-slate-200">
          City
          <input required value={city} onChange={(e) => setCity(e.target.value)} autoComplete="address-level2" className={field} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-slate-200">
        Looking for
        <select value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
          {needs.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        Send on WhatsApp
      </button>
    </form>
  );
}
