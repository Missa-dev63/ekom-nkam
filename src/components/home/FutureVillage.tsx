"use client";

import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

const pillars = [
  {
    title: "De site à village touristique",
    text: "Révélé au monde dans les années 1980 par le tournage de Greystoke (Tarzan) avec Christophe Lambert, Ekom-Nkam s’ouvre à l’international et participe aux Journées mondiales du tourisme.",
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
    <section className="bg-gradient-to-b from-[#e8f6fd] to-[#d6eefc] py-[clamp(4rem,9vw,7.5rem)] text-ink">
      <Container wide>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionLabel>Demain Ekom-Nkam · CODENKAM</SectionLabel>
            <TextReveal
              as="h2"
              text="Un village futuriste ancré dans son histoire"
              className="display-section mt-4 max-w-3xl text-ink"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-muted">
              Ouvert au monde par son site éco-touristique de dimension internationale, Ekom-Nkam
              aspire à devenir un véritable village touristique moderne — sans jamais renier la
              forêt ni la mémoire Sawa.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 border-t border-forest/15 pt-10 sm:grid-cols-3 sm:gap-8">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={0.08 * i}
              className="rounded-xl border border-forest/15 bg-white/80 p-6 shadow-xs"
            >
              <h3 className="font-display text-2xl font-normal text-ink">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.18}
          className="mt-12 flex flex-col justify-between gap-6 border-t border-forest/15 pt-8 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-4">
            <TextLink href="/devenir-partenaire">
              Rejoindre / soutenir
            </TextLink>
            <TextLink href="/decouvrir">
              Lire la carte d’identité
            </TextLink>
          </div>
          <p className="font-display text-base italic text-muted sm:text-right">
            Récit officiel du village — Olivier Küntz Ebong, Historien
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
