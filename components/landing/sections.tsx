import {
  Banknote,
  Calculator,
  Check,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  WifiOff,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { BrandMark } from "@/components/landing/navbar";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { cn } from "cn";

interface FeatureItem {
  titulo: string;
  descripcion: string;
}

interface QuienesSomosData {
  titulo: string;
  subtitulo: string;
  parrafos: string[];
  pilares: { titulo: string; descripcion: string }[];
}

interface PasoItem {
  paso: string;
  titulo: string;
  descripcion: string;
}

interface FaqItem {
  pregunta: string;
  respuesta: string;
}

const FEATURE_ICONS = [Banknote, Calculator, ShieldCheck, WifiOff];

export function FeaturesSection({ features }: { features: FeatureItem[] }) {
  return (
    <section id="beneficios" className="border-t border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Todo lo que necesitas en el mostrador, sin complicaciones
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            Diseñado para resolver los cuatro problemas que más tiempo y dinero le
            cuestan a un negocio pequeño cada semana.
          </p>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] ?? Check;
            return (
              <div
                key={feature.titulo}
                className="flex gap-4 border-t border-border pt-6"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-soft text-emerald-brand-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-ink">
                    {feature.titulo}
                  </h3>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-ink-muted sm:text-base">
                    {feature.descripcion}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ data }: { data: QuienesSomosData }) {
  return (
    <section id="quienes-somos" className="bg-ink py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {data.titulo}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-emerald-100/90">
              {data.subtitulo}
            </p>
            <div className="mt-8 space-y-5 max-w-xl text-base leading-relaxed text-white/80">
              {data.parrafos.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6 lg:col-span-5">
            {data.pilares.map((pilar) => (
              <div
                key={pilar.titulo}
                className="rounded-xl border border-white/15 bg-white/5 p-5"
              >
                <h3 className="text-base font-semibold text-white">
                  {pilar.titulo}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  {pilar.descripcion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection({
  pasos,
  negocios,
}: {
  pasos: PasoItem[];
  negocios: string[];
}) {
  return (
    <section id="como-funciona" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Cómo funciona en el día a día
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            Tres pasos simples para empezar a cobrar con orden desde el primer turno.
          </p>
        </div>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {pasos.map((item) => (
            <li
              key={item.paso}
              className="flex flex-col rounded-xl border border-border bg-white p-6"
            >
              <span className="text-sm font-bold text-emerald-brand tabular-nums">
                Paso {item.paso}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">
                {item.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {item.descripcion}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-xl border border-border bg-white px-6 py-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <Store className="size-4 text-emerald-brand shrink-0" aria-hidden="true" />
            Ideal para:
          </div>
          <ul className="mt-3 flex flex-wrap gap-2 sm:mt-0 sm:justify-end">
            {negocios.map((negocio) => (
              <li
                key={negocio}
                className="rounded-md bg-paper px-3 py-1.5 text-sm text-ink-muted ring-1 ring-border"
              >
                {negocio}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  return (
    <section id="preguntas" className="border-t border-border bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base text-ink-muted">
            Respuestas directas sobre cómo funciona AdmiCash en tu negocio.
          </p>
        </div>

        <Accordion className="mt-10 divide-y divide-border rounded-xl border border-border bg-paper/40 px-6">
          {items.map((item, idx) => (
            <AccordionItem key={item.pregunta} value={`faq-${idx}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-semibold text-ink hover:no-underline">
                {item.pregunta}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.respuesta}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function CtaAndFooter() {
  return (
    <>
      <section className="border-t border-border bg-emerald-soft/60 py-16 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Mira AdmiCash funcionando con tu tipo de negocio
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Escríbenos por WhatsApp y te mostramos cómo cargar tus productos, cobrar
              en mostrador y cerrar tu caja sin descuadres.
            </p>
          </div>
          <a
            href={getWhatsAppUrl(
              "Hola, quiero ver una demo de AdmiCash y consultar cómo implementarlo en mi negocio."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 shrink-0 gap-2.5 rounded-lg bg-emerald-brand px-6 text-base font-semibold text-white hover:bg-emerald-brand-dark"
            )}
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Hablar por WhatsApp
          </a>
        </div>
      </section>

      <footer className="border-t border-border bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <BrandMark heightClass="h-10" />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
                Control de caja e inventario local-first para pequeños negocios en {SITE.location}.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink">Secciones</h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>
                  <a href="#beneficios" className="hover:text-ink">
                    Beneficios
                  </a>
                </li>
                <li>
                  <a href="#quienes-somos" className="hover:text-ink">
                    Quiénes somos
                  </a>
                </li>
                <li>
                  <a href="#como-funciona" className="hover:text-ink">
                    Cómo funciona
                  </a>
                </li>
                <li>
                  <a href="#preguntas" className="hover:text-ink">
                    Preguntas frecuentes
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink">Contacto comercial</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <Mail className="size-4 text-emerald-brand shrink-0" aria-hidden="true" />
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ink"
                  >
                    <Phone className="size-4 text-emerald-brand shrink-0" aria-hidden="true" />
                    WhatsApp: {SITE.phoneDisplay}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
            <span>© 2026 {SITE.name} ({SITE.domain}). Todos los derechos reservados.</span>
            <span>{SITE.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
