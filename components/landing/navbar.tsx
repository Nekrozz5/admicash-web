import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { cn } from "cn";

const NAV_LINKS = [
  { href: "#beneficios", label: "Beneficios" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#preguntas", label: "Preguntas" },
];

export function BrandMark({
  className,
  heightClass = "h-9",
}: {
  className?: string;
  heightClass?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logo-horizontal.png"
      alt={SITE.name}
      width={724}
      height={241}
      className={cn(heightClass, "w-auto object-contain", className)}
    />
  );
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${SITE.name} - Inicio`}
        >
          <BrandMark heightClass="h-9 sm:h-10" />
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "sm" }),
            "h-9 gap-2 rounded-lg bg-emerald-brand px-3.5 text-sm font-semibold text-white hover:bg-emerald-brand-dark"
          )}
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Solicitar una demo</span>
          <span className="sm:hidden">Demo</span>
        </a>
      </div>
    </header>
  );
}
