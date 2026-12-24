export const SITE = {
  name: "AdmiCash",
  domain: "admicash.com",
  url: "https://admicash.com",
  whatsappNumber: "59175940841",
  phoneDisplay: "+591 75940841",
  whatsappMessage:
    "Hola, quiero solicitar una demo de AdmiCash para mi negocio.",
  email: "jairo.montano@admicash.com",
  location: "Bolivia",
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const message = encodeURIComponent(customMessage ?? SITE.whatsappMessage);
  return `https://wa.me/${SITE.whatsappNumber}?text=${message}`;
}
