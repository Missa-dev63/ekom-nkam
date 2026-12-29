"use client";

import Link from "next/link";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { Calendar, MessageCircle, Users, X } from "lucide-react";
import { experienceOptions } from "@/data/contact";
import { whatsappLink } from "@/lib/whatsapp";
import { useLanguage } from "@/components/providers/LanguageContext";
import { useToast } from "@/components/providers/ToastContext";

type BookingSheetContextValue = {
  openBooking: (defaultExperience?: string) => void;
  closeBooking: () => void;
};

const BookingSheetContext = createContext<BookingSheetContextValue>({
  openBooking: () => undefined,
  closeBooking: () => undefined,
});

export function BookingSheetProvider({ children }: { children: ReactNode }) {
  const { locale } = useLanguage();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [experience, setExperience] = useState<string>(experienceOptions[0] ?? "Visite des chutes");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(2);
  const [name, setName] = useState("");

  const openBooking = useCallback((defaultExperience?: string) => {
    if (defaultExperience) setExperience(defaultExperience);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 500) {
      closeBooking();
    }
  };

  const handleWhatsAppBooking = () => {
    const parts = [
      locale === "fr"
        ? `Bonjour, je souhaite réserver : ${experience}.`
        : `Hello, I would like to book: ${experience}.`,
      date ? (locale === "fr" ? `Date : ${date}.` : `Date: ${date}.`) : "",
      locale === "fr" ? `Personnes : ${people}.` : `Guests: ${people}.`,
      name ? (locale === "fr" ? `Nom : ${name}.` : `Name: ${name}.`) : "",
    ].filter(Boolean);
    const url = whatsappLink(parts.join(" "));
    window.open(url, "_blank", "noopener,noreferrer");
    showToast(locale === "fr" ? "Ouverture de WhatsApp" : "Opening WhatsApp");
    closeBooking();
  };

  return (
    <BookingSheetContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[75] flex items-end justify-center sm:items-center sm:p-4">
            <motion.div
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={closeBooking}
              className="fixed inset-0 bg-ink/50 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={locale === "fr" ? "Réservation rapide" : "Quick booking"}
              initial={{ y: "100%", opacity: 0.9 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.9 }}
              transition={{ type: "spring", damping: 32, stiffness: 360 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0.04, bottom: 0.45 }}
              onDragEnd={handleDragEnd}
              className="relative z-10 w-full max-w-lg rounded-t-[28px] bg-white px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.18)] sm:rounded-3xl sm:p-7"
            >
              <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-ink/15 sm:hidden" aria-hidden />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label-caps text-earth">
                    {locale === "fr" ? "Réservation rapide" : "Quick booking"}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-ink sm:text-3xl">
                    {locale === "fr" ? "Préparez votre visite" : "Plan your visit"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeBooking}
                  aria-label={locale === "fr" ? "Fermer" : "Close"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sand text-ink transition active:scale-95 hover:bg-ink/10"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                <label className="block text-xs font-semibold text-ink">
                  {locale === "fr" ? "Expérience souhaitée" : "Experience"}
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-ink/12 bg-sand px-3.5 py-3 text-sm font-medium text-ink outline-none focus:border-forest focus:bg-white"
                  >
                    {experienceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs font-semibold text-ink">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden />
                      {locale === "fr" ? "Date" : "Date"}
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-ink/12 bg-sand px-3 py-3 text-sm text-ink outline-none focus:border-forest focus:bg-white"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-ink">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-muted" aria-hidden />
                      {locale === "fr" ? "Personnes" : "Guests"}
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={people}
                      onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
                      className="mt-1.5 w-full rounded-xl border border-ink/12 bg-sand px-3.5 py-3 text-sm text-ink outline-none focus:border-forest focus:bg-white"
                    />
                  </label>
                </div>

                <label className="block text-xs font-semibold text-ink">
                  {locale === "fr" ? "Votre nom (optionnel)" : "Your name (optional)"}
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === "fr" ? "Ex. Paul Mbarga" : "e.g. Paul Mbarga"}
                    className="mt-1.5 w-full rounded-xl border border-ink/12 bg-sand px-3.5 py-3 text-sm text-ink outline-none focus:border-forest focus:bg-white"
                  />
                </label>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleWhatsAppBooking}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(255,56,92,0.3)] transition-all duration-200 hover:bg-terracotta active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  {locale === "fr" ? "Continuer sur WhatsApp" : "Continue on WhatsApp"}
                </button>
                <Link
                  href="/contact"
                  onClick={closeBooking}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-ink/15 bg-white px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-sand active:scale-[0.98]"
                >
                  {locale === "fr" ? "Utiliser le formulaire complet" : "Use full contact form"}
                </Link>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </BookingSheetContext.Provider>
  );
}

export function useBookingSheet() {
  return useContext(BookingSheetContext);
}
