"use client";

import Link from "next/link";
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
    <section className="bg-forest py-[clamp(4.5rem,10vw,8.5rem)] text-cream">
      <Container wide>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel light>Demain Ekom-Nkam · CODENKAM</SectionLabel>
            <TextReveal
              as="h2"
              text="Un village futuriste ancré dans son histoire"
              className="display-section mt-4 max-w-3xl text-cream"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-cream/80">
              Ouvert au monde par son site éco-touristique de dimension internationale, Ekom-Nkam
              aspire à devenir un véritable village touristique moderne — sans jamais renier la
              forêt ni la mémoire Sawa.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 border-t border-cream/20 pt-10 sm:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.08 * i}>
              <h3 className="font-display text-2xl font-light text-cream">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/75">{p.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.18}
          className="mt-14 flex flex-col justify-between gap-6 border-t border-cream/15 pt-8 sm:flex-row sm:items-end"
        >
          <div className="flex flex-wrap items-center gap-8">
            <TextLink href="/devenir-partenaire" light>
              Rejoindre / soutenir
            </TextLink>
            <Link
              href="/decouvrir"
              className="border-b border-cream/35 pb-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-cream/85 transition hover:border-cream hover:text-cream"
            >
              Lire la carte d’identité
            </Link>
          </div>
          <p className="font-display text-base italic text-cream/75 sm:text-right">
            Récit officiel du village — Olivier Küntz Ebong, Historien
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
