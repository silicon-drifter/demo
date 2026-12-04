import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { company } from "@/data/catalog";
import Footer from "@/components/Footer";
import InquiryProvider from "@/components/InquiryProvider";
import Navbar from "@/components/Navbar";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: `${company.name} | Wholesale Winter Accessories and Kids Wear, ${company.city}`,
  description: `${company.name} is a wholesale supplier of winter accessories, kids’ clothing sets, socks, winter gloves, innerwear, belts and printed tote bags. Assorted colour packs of 6 to 12 pieces, ready stock, dispatch across India.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased">
        <InquiryProvider>
          <Navbar />
          {children}
          <Footer />
        </InquiryProvider>
      </body>
    </html>
  );
}
