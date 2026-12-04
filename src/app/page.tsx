import CtaBand from "@/components/CtaBand";
import Catalog from "@/components/Catalog";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Process from "@/components/Process";

export default function Home() {
  return (
    <main>
      <Hero />
      <Catalog />
      <Features />
      <Process />
      <CtaBand />
    </main>
  );
}
