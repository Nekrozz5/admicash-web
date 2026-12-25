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
  title: "AdmiCash — Sistema de control de ventas ubicado en la nube en Bolivia",
  description:
    "Controla tu caja y descubre qué productos te dejan más margen de utilidades. Sistema de control de ventas ubicado en la nube accesible desde el navegador con control de cajas, inventario automático, recetas, simulador de rentabilidad y reportes.",
  openGraph: {
    title: "AdmiCash — Controla tu caja y descubre qué productos te dejan más margen de utilidades",
    description:
      "Sistema de control de ventas ubicado en la nube para cafeterías, restaurantes y comercios en Bolivia. Pagos en efectivo, QR y mixtos, inventario automático y análisis de rentabilidad.",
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
