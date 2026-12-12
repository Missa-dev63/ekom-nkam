"use client";

import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire sur WhatsApp à la conciergerie"
      title="Conciergerie WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center border border-cream/25 bg-ink/85 text-cream shadow-md backdrop-blur-sm transition duration-300 hover:bg-terracotta focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
    >
      <MessageCircle className="h-4 w-4" aria-hidden />
    </a>
  );
}
