"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SITE, getWhatsAppUrl } from "@/lib/site";
import { cn } from "cn";

const NAV_LINKS = [
  { href: "/inicio", label: "Inicio" },
  { href: "/beneficios", label: "Beneficios" },
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/como-funciona", label: "Cómo funciona" },
  { href: "/preguntas", label: "Preguntas" },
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
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${SITE.name} - Inicio`}
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark heightClass="h-9 sm:h-10" />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/inicio"
                ? pathname === "/" || pathname === "/inicio"
                : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  isActive
                    ? "text-emerald-brand-dark font-semibold"
                    : "text-ink-muted hover:text-ink"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "h-9 gap-2 rounded-lg bg-emerald-brand px-3.5 text-sm font-semibold text-white transition-transform hover:bg-emerald-brand-dark active:scale-[0.98]"
            )}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Solicitar una demo</span>
            <span className="sm:hidden">Demo</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-white text-ink md:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-border bg-white px-4 py-3 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/inicio"
                  ? pathname === "/" || pathname === "/inicio"
                  : pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-emerald-soft text-emerald-brand-dark font-semibold"
                        : "text-ink-muted hover:bg-paper hover:text-ink"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
