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
      className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-white/95 text-forest shadow-[0_8px_24px_rgba(24,34,44,0.16)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-forest hover:text-white active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:bottom-6 lg:right-6 lg:h-auto lg:w-auto lg:gap-2 lg:px-5 lg:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
      <span className="hidden text-sm font-semibold lg:inline">WhatsApp</span>
    </a>
  );
}
