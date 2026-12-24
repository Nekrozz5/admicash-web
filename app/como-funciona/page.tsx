import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { CtaAndFooter, HowItWorksSection } from "@/components/landing/sections";
import content from "@/data/content.json";

export const metadata: Metadata = {
  title: "Cómo funciona — AdmiCash",
  description:
    "Descubre en tres pasos cómo operar tu catálogo, cobrar en efectivo, QR o mixto y revisar tu rentabilidad diaria con AdmiCash.",
};

export default function ComoFuncionaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 animate-fade-up">
        <HowItWorksSection
          pasos={content.comoFunciona}
          negocios={content.negocios}
        />
      </main>
      <CtaAndFooter />
    </div>
  );
}
