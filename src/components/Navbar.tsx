"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Factory, ListChecks, Menu, MessageCircle, X } from "lucide-react";
import { company } from "@/data/catalog";
import { rateListLink } from "@/lib/whatsapp";
import { useInquiry } from "./InquiryProvider";

const links = [
  { href: "/#catalog", label: "Catalog" },
  { href: "/#capacity", label: "Why Vastramilap" },
  { href: "/#process", label: "Bulk Process" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 8);
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const { count, openDrawer } = useInquiry();

  return (
    <header className={`sticky top-0 z-40 border-b-2 border-slate-900 bg-slate-50/90 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_24px_-14px_rgba(22,19,15,0.5)]" : ""}`}>
      <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-amber-400" style={{ transform: `scaleX(${progress})` }} />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-amber-300">
            <Factory className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-lg font-semibold leading-none text-slate-900">{company.name}</span>
            <span className="block text-xs font-bold text-emerald-700">B2B Wholesale Portal</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="link-u py-1 text-sm font-bold text-slate-700 hover:text-slate-900">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {count > 0 && (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center gap-1.5 rounded-md border-2 border-slate-900 bg-amber-300 px-3 py-1.5 text-sm font-extrabold text-slate-900"
              aria-label={`Open inquiry list, ${count} selected`}
            >
              <ListChecks className="h-4 w-4" aria-hidden />
              {count}
            </button>
          )}
          <a
            href={rateListLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hard inline-flex items-center gap-2 rounded-md border-2 border-slate-900 bg-emerald-600 px-3.5 py-1.5 text-sm font-extrabold text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            <span className="hidden sm:inline">Request Rate List (WhatsApp)</span>
            <span className="sm:hidden">Rate List</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md border-2 border-slate-900 p-1.5 text-slate-900 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-2 lg:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-slate-100 py-3 text-sm font-bold text-slate-800 last:border-0"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
