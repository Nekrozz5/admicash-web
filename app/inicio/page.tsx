import type { Metadata } from "next";
import { LandingHome } from "@/app/page";

export const metadata: Metadata = {
  title: "Inicio — AdmiCash",
  description:
    "Controla tu caja y descubre qué productos te dejan más margen de utilidades con AdmiCash, tu sistema de control de ventas ubicado en la nube para Bolivia.",
};

export default function InicioPage() {
  return <LandingHome />;
}
