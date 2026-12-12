import { getSiteConfig } from "./site";

export function whatsappLink(message?: string) {
  const { whatsapp } = getSiteConfig();
  const text = encodeURIComponent(
    message ||
      "Bonjour, je souhaite des informations pour visiter les chutes d’Ekom-Nkam.",
  );
  return `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${text}`;
}
