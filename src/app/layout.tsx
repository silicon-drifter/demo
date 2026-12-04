import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { company } from "@/data/catalog";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: `${company.name} | Wholesale Footwear Manufacturer, ${company.city}`,
  description: `Factory-direct wholesale footwear from ${company.city}. Sports shoes, slippers, formal, school shoes and sandals. Low MOQ, OEM and private label, pan-India dispatch.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">{children}</body>
    </html>
  );
}
