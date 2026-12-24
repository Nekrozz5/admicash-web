import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "AdmiCash — Control de caja e inventario para pequeños negocios en Bolivia",
  description:
    "Sistema POS local-first para cafeterías, tiendas y comercios que no emiten factura. Arqueo separado de Efectivo y QR, inventario con Costo Promedio Ponderado (CPP) y control de roles.",
  openGraph: {
    title: "AdmiCash — Control total de tu caja e inventario",
    description:
      "Cuadra Efectivo y QR por separado, calcula tu margen real con CPP y sigue cobrando aunque falle internet.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "es_BO",
    type: "website",
    images: [
      {
        url: "/brand/icon-navy.png",
        width: 512,
        height: 512,
        alt: "AdmiCash",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
