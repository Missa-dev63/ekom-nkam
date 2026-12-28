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
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[3px] border border-white/20 bg-forest px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-white shadow-md transition-colors duration-200 hover:bg-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:bottom-5 sm:right-5"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden />
      <span>WhatsApp</span>
    </a>
  );
}
