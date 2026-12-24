import { GoogleGenAI } from "@google/genai";
import { mkdir, writeFile } from "node:fs/promises";

const ai = new GoogleGenAI({});

const prompt = `
Eres redactor comercial de software B2B para pequeños negocios en Bolivia.
Genera el contenido en español para la landing comercial de "AdmiCash" (admicash.com), un sistema POS local-first de control de caja e inventario para negocios que no emiten factura (cafeterías, tiendas, comedores, comercios pequeños).

Puntos clave a destacar:
- Arqueo separado de Efectivo y pagos QR (claro y sin confusiones al cerrar caja).
- Inventario híbrido con cálculo de Costo Promedio Ponderado (CPP).
- Control de usuarios/roles (administrador y cajeros).
- Funciona rápido y de forma local, pensado para el día a día en Bolivia.

Devuelve ÚNICAMENTE un JSON válido (sin bloques de markdown ni texto extra) con esta estructura exacta:
{
  "hero": {
    "badge": "texto corto",
    "titulo": "título directo de alto impacto",
    "subtitulo": "explicación clara en 1-2 oraciones",
    "ctaPrimario": "texto botón WhatsApp",
    "ctaSecundario": "texto botón secundario"
  },
  "features": [
    { "titulo": "", "descripcion": "" }
  ],
  "comoFunciona": [
    { "paso": "01", "titulo": "", "descripcion": "" }
  ],
  "faq": [
    { "pregunta": "", "respuesta": "" }
  ]
}
Incluye 4 items en "features", 3 en "comoFunciona" y 4 en "faq".
`;

const response = await ai.interactions.create({
  model: "gemini-3.8-flash",
  input: prompt,
});

const raw = response.output_text.trim().replace(/^```json\s*/i, "").replace(/\s*```$/, "");
const data = JSON.parse(raw);

await mkdir("data", { recursive: true });
await writeFile("data/content.json", JSON.stringify(data, null, 2), "utf8");

console.log("Listo: contenido guardado en data/content.json");
