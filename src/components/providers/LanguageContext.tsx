"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";

export type Locale = "fr" | "en";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
};

const LanguageContext = createContext<LanguageContextValue>({
  locale: "fr",
  setLocale: () => undefined,
  toggleLocale: () => undefined,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("fr");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ekom-locale");
      if (saved === "en" || saved === "fr") {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("ekom-locale", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLocale = () => setLocale(locale === "fr" ? "en" : "fr");

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

const NAV_EN: Record<string, string> = {
  Histoire: "History",
  Découvrir: "Discover",
  "À voir": "Sights",
  Saveurs: "Flavors",
  Séjour: "Stay",
  Infos: "Info",
  Accueil: "Home",
  Chutes: "Falls",
  Activités: "Activities",
  Dormir: "Stays",
  Réserver: "Book",
  "Réserver une visite": "Book a visit",
};

export function translateLabel(label: string, locale: Locale): string {
  if (locale === "fr") return label;
  return NAV_EN[label] ?? label;
}
