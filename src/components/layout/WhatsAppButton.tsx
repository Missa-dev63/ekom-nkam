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
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-xs font-semibold tracking-wide text-white shadow-lg ring-2 ring-white/70 transition duration-200 hover:bg-earth active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:bottom-5 sm:right-5 sm:px-5 sm:text-sm"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden />
      <span>WhatsApp</span>
    </a>
  );
}
