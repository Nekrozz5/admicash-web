import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { ArqueoPreview } from "@/components/landing/arqueo-preview";
import {
  AboutSection,
  CtaAndFooter,
  FaqSection,
  FeaturesSection,
  HowItWorksSection,
  ThreeQuestionsSection,
} from "@/components/landing/sections";
import { buttonVariants } from "@/components/ui/button";
import { getWhatsAppUrl } from "@/lib/site";
import content from "@/data/content.json";
import { cn } from "cn";

export function LandingHome() {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="animate-fade-up inline-flex items-center rounded-full border border-emerald-brand/20 bg-emerald-soft px-3.5 py-1 text-xs font-semibold text-emerald-brand-dark">
                {content.hero.badge}
              </span>

              <h1
                style={{ animationDelay: "70ms" }}
                className="animate-fade-up mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl"
              >
                {content.hero.titulo}
              </h1>

              <p
                style={{ animationDelay: "140ms" }}
                className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
              >
                {content.hero.subtitulo}
              </p>

              <div
                style={{ animationDelay: "210ms" }}
                className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "h-12 gap-2.5 rounded-lg bg-emerald-brand px-6 text-base font-semibold text-white transition-transform hover:bg-emerald-brand-dark active:scale-[0.98]"
                  )}
                >
                  <MessageCircle className="size-5" aria-hidden="true" />
                  {content.hero.ctaPrimario}
                </a>
                <Link
                  href="/beneficios"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-12 rounded-lg border-border bg-white px-6 text-base font-semibold text-ink hover:bg-muted"
                  )}
                >
                  {content.hero.ctaSecundario}
                </Link>
              </div>

              <ul
                style={{ animationDelay: "260ms" }}
                className="animate-fade-up mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted"
              >
                {content.hero.puntos.map((punto) => (
                  <li key={punto} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-emerald-brand" aria-hidden="true" />
                    {punto}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ animationDelay: "160ms" }} className="animate-fade-up lg:col-span-6">
              <ArqueoPreview />
            </div>
          </div>
        </section>

        <ThreeQuestionsSection data={content.tresPreguntas} />
        <FeaturesSection features={content.features} />
        <AboutSection data={content.quienesSomos} />
        <HowItWorksSection
          pasos={content.comoFunciona}
          negocios={content.negocios}
        />
        <FaqSection items={content.faq} />
      </main>

      <CtaAndFooter />
    </div>
  );
}

export default function Home() {
  return <LandingHome />;
}
