import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { CtaAndFooter, FaqSection } from "@/components/landing/sections";
import content from "@/data/content.json";

export const metadata: Metadata = {
  title: "Preguntas frecuentes — AdmiCash",
  description:
    "Respuestas sobre el funcionamiento en la nube, control de cajas, recetas, combos, rentabilidad y reportes de AdmiCash.",
};

export default function PreguntasPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 animate-fade-up">
        <FaqSection items={content.faq} />
      </main>
      <CtaAndFooter />
    </div>
  );
}
