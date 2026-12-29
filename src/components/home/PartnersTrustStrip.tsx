"use client";

import Link from "next/link";
import { Building2, Compass, Landmark, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useLanguage } from "@/components/providers/LanguageContext";

const PARTNERS = {
  fr: [
    {
      name: "MINTOUL",
      role: "Ministère du Tourisme et des Loisirs",
      href: "https://mintoul.gov.cm/",
      external: true,
      icon: Landmark,
    },
    {
      name: "Commune de Baré-Bakem",
      role: "Collectivité locale du Moungo",
      href: "/decouvrir",
      external: false,
      icon: Building2,
    },
    {
      name: "CODENKAM",
      role: "Comité de développement d’Ekom-Nkam",
      href: "/devenir-partenaire",
      external: false,
      icon: Users,
    },
    {
      name: "Guides locaux",
      role: "Accueil et visites encadrées sur site",
      href: "/devenir-guide",
      external: false,
      icon: Compass,
    },
  ],
  en: [
    {
      name: "MINTOUL",
      role: "Ministry of Tourism and Leisure",
      href: "https://mintoul.gov.cm/",
      external: true,
      icon: Landmark,
    },
    {
      name: "Baré-Bakem Council",
      role: "Local municipality in the Moungo division",
      href: "/decouvrir",
      external: false,
      icon: Building2,
    },
    {
      name: "CODENKAM",
      role: "Ekom-Nkam Development Committee",
      href: "/devenir-partenaire",
      external: false,
      icon: Users,
    },
    {
      name: "Local Guides",
      role: "On-site welcome and guided visits",
      href: "/devenir-guide",
      external: false,
      icon: Compass,
    },
  ],
};

export function PartnersTrustStrip() {
  const { locale } = useLanguage();
  const items = PARTNERS[locale];

  return (
    <section
      aria-label={locale === "fr" ? "Ancrage institutionnel et local" : "Institutional and local partners"}
      className="border-t border-ink/8 bg-cream py-12 sm:py-16"
    >
      <Container wide>
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="label-caps text-earth">
              {locale === "fr" ? "Ancrage & confiance" : "Local & institutional trust"}
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-ink sm:text-3xl">
              {locale === "fr"
                ? "Porté par le territoire et ses acteurs"
                : "Backed by local and national institutions"}
            </h2>
          </div>
          <p className="text-xs text-muted sm:text-sm">
            {locale === "fr"
              ? "Littoral, Moungo, Cameroun"
              : "Littoral Region, Moungo, Cameroon"}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((partner) => {
            const Icon = partner.icon;
            const cardClass =
              "group flex items-start gap-3.5 rounded-2xl border border-ink/8 bg-sand/70 p-4 transition-all duration-200 hover:border-forest/30 hover:bg-white hover:shadow-xs";
            const content = (
              <>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-forest shadow-2xs">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink group-hover:text-forest">
                    {partner.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-muted">{partner.role}</p>
                </div>
              </>
            );

            if (partner.external) {
              return (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {content}
                </a>
              );
            }

            return (
              <Link key={partner.name} href={partner.href} className={cardClass}>
                {content}
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
