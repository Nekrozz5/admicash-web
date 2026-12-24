import type { Metadata } from "next";
import { Navbar } from "@/components/landing/navbar";
import { AboutSection, CtaAndFooter } from "@/components/landing/sections";
import content from "@/data/content.json";

export const metadata: Metadata = {
  title: "Quiénes somos — AdmiCash",
  description:
    "Conoce la historia y el propósito de AdmiCash: herramientas claras en la nube para cafeterías, restaurantes y comercios en Bolivia.",
};

export default function QuienesSomosPage() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />
      <main className="flex-1 animate-fade-up">
        <AboutSection data={content.quienesSomos} />
      </main>
      <CtaAndFooter />
    </div>
  );
}
