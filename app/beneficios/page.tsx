import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import {
  CtaAndFooter,
  FeaturesSection,
  ThreeQuestionsSection,
} from "@/components/landing/sections";
import content from "@/data/content.json";

export const metadata: Metadata = {
  title: "Beneficios y funcionalidades — AdmiCash",
  description:
    "Punto de venta, control de cajas, inventario automático, recetas y combos, inteligencia comercial, simulador de rentabilidad, gestión de restaurantes y reportes.",
};

export default function BeneficiosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 animate-fade-up">
        <FeaturesSection features={content.features} />
        <ThreeQuestionsSection data={content.tresPreguntas} />
      </main>
      <CtaAndFooter />
    </div>
  );
}
