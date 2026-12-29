"use client";

import Link from "next/link";
import { BedDouble, UtensilsCrossed, Waves } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/components/providers/LanguageContext";

const CARDS = {
  fr: [
    {
      href: "/chutes-de-tarzan",
      title: "Les Chutes d’Ekom-Nkam",
      subtitle: "80 m de hauteur, belvédère et visite guidée",
      icon: Waves,
    },
    {
      href: "/ou-dormir",
      title: "Où dormir",
      subtitle: "Hôtels et lodges à Nkongsamba, Melong et Mbouroukou",
      icon: BedDouble,
    },
    {
      href: "/gastronomie",
      title: "Saveurs & Restaurants",
      subtitle: "Koki, vin de palme et tables du Moungo",
      icon: UtensilsCrossed,
    },
  ],
  en: [
    {
      href: "/chutes-de-tarzan",
      title: "Ekom-Nkam Waterfalls",
      subtitle: "80 m twin falls, viewpoint and guided visits",
      icon: Waves,
    },
    {
      href: "/ou-dormir",
      title: "Where to Stay",
      subtitle: "Hotels and lodges in Nkongsamba, Melong and Mbouroukou",
      icon: BedDouble,
    },
    {
      href: "/gastronomie",
      title: "Food & Restaurants",
      subtitle: "Traditional koki, palm wine and local Moungo tables",
      icon: UtensilsCrossed,
    },
  ],
};

export function QuickAccessStrip() {
  const { locale } = useLanguage();
  const items = CARDS[locale];

  return (
    <section
      aria-label={locale === "fr" ? "Accès rapide" : "Quick access"}
      className="bg-cream pt-8 sm:pt-10"
    >
      <Container wide>
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-4 shadow-[0_4px_18px_rgba(34,34,34,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-[0_10px_28px_rgba(34,34,34,0.09)]"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sand text-forest transition-colors duration-200 group-hover:bg-forest group-hover:text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-semibold text-ink transition-colors group-hover:text-forest sm:text-base">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted sm:text-sm">
                    {item.subtitle}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="shrink-0 text-sm font-semibold text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-forest"
                >
                  →
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
