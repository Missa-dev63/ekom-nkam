"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

const pillars = [
  {
    title: "De site à village touristique",
    text: "Révélé au monde dans les années 1980 par le tournage de Greystoke (Tarzan) avec Christophe Lambert, Ekom-Nkam rayonne à l’international et a accueilli en décembre 2026 le lancement officiel de la saison touristique 2027 des aires culturelles Sawa et Grassfields.",
  },
  {
    title: "Mobilisation CODENKAM",
    text: "Élites locales, diaspora et pouvoirs publics portent ensemble les chantiers essentiels : route en voie de goudronnage, école publique, électrification rurale, eau potable et téléphonie.",
  },
  {
    title: "Bataille du vivant",
    text: "Protection des primates, lutte contre le braconnage des espèces protégées et préservation des essences ligneuses rares au cœur de la forêt sempervirente.",
  },
];

export function FutureVillage() {
  return (
    <section className="bg-cream py-16 sm:py-24 text-ink">
      <Container wide>
        <div className="rounded-[2rem] border border-forest/12 bg-sand p-6 sm:p-10 lg:p-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <Reveal className="lg:col-span-7">
              <SectionLabel>Demain Ekom-Nkam · CODENKAM</SectionLabel>
              <TextReveal
                as="h2"
                text="Un village futuriste ancré dans son histoire"
                className="display-section mt-3 max-w-3xl text-ink"
              />
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                Ouvert au monde par son site éco-touristique de dimension internationale, Ekom-Nkam
                aspire à devenir un véritable village touristique moderne, sans jamais renier la
                forêt ni la mémoire Sawa.
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
            {pillars.map((p, i) => (
              <Reveal
                key={p.title}
                delay={0.08 * i}
                className="rounded-3xl bg-white p-6 shadow-[0_6px_24px_rgba(24,34,44,0.04)]"
              >
                <h3 className="font-display text-2xl font-medium text-ink">{p.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal
            delay={0.18}
            className="mt-10 flex flex-col justify-between gap-5 border-t border-ink/10 pt-7 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-3">
              <TextLink href="/devenir-partenaire">
                Rejoindre / soutenir
              </TextLink>
              <TextLink href="/decouvrir">
                Lire la carte d’identité
              </TextLink>
            </div>
            <p className="font-display text-base italic text-muted sm:text-right">
              Récit officiel : Olivier Küntz Ebong, Historien
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
