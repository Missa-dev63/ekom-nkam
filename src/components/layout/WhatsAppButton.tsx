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
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-cream/30 bg-forest/95 text-cream shadow-lg backdrop-blur-sm transition duration-300 hover:bg-terracotta focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:bottom-5 sm:right-5 sm:rounded-none"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
    </a>
  );
}
