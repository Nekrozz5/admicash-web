import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

const response = await ai.interactions.create({
  model: "gemini-3.8-flash",
  input: "Escribe 3 frases cortas y claras para vender un sistema de control de caja y QR para negocios pequeños en Bolivia que no facturan.",
});

console.log(response.output_text);
