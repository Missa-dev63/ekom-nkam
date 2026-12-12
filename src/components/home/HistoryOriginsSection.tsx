"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

const MILESTONES = [
  { date: "1080", label: "Migrations Sawa (Ngo ni Essongo)" },
  { date: "1150", label: "Découverte par le chasseur Mbo Njeukeu" },
  { date: "1884", label: "Pacte Germano-Duala & route pavée" },
  { date: "1918", label: "Destruction du pont allemand sur le Nkam" },
];

export function HistoryOriginsSection() {
  return (
    <section
      id="histoire-et-origines"
      className="scroll-mt-16 bg-cream py-16 sm:py-24"
      aria-label="Histoire et origines d’Ekom-Nkam"
    >
      <Container wide className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:aspect-[5/6] lg:max-h-[560px]">
            <Image
              src="/images/nature/forest-fog-ekom.jpg"
              alt="Forêt tropicale brumeuse d’Ekom-Nkam dans le canton Mbara"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <p className="mt-3 text-xs italic text-muted">
            Canton Mbara · Arrondissement de Baré-Bakem · Région du Littoral
          </p>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionLabel>Histoire et origines</SectionLabel>
          <TextReveal
            as="h2"
            text="Ekom-Nkam, don des chutes d’Ekom"
            className="display-section max-w-2xl text-forest"
          />

          <p className="mt-6 font-display text-2xl font-light italic leading-snug text-earth">
            « Eti mi EKOM ngô ! » — Ça m’étonne : le fleuve Nkam devenu merveilleux.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <p className="text-base leading-relaxed text-muted">
              Village millénaire du grand peuple <strong>Sawa Ngo ni Essongo</strong>, Ekom-Nkam
              naît vers <strong>1150</strong> lorsqu’un chasseur de la famille{" "}
              <strong>Mbo Njeukeu</strong>, suivant un grondement sourd dans la forêt, écarte les
              feuillages et découvre le gouffre vertigineux des chutes jumelles.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Du <em>Rio dos Camarões</em> (1472) à la route caravanière pavée et aux vestiges du{" "}
              <strong>pont allemand détruit en 1918</strong>, la mémoire du village — transmise
              autour du feu et portée par l’historien <strong>Olivier Küntz Ebong</strong> — unit
              fierté Sawa et patrimoine du Littoral.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-ink/12 py-6 sm:grid-cols-4">
            {MILESTONES.map((item) => (
              <div key={item.date}>
                <dt className="font-mono text-sm font-semibold text-terracotta">{item.date}</dt>
                <dd className="mt-1 text-xs leading-snug text-forest">{item.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-8">
            <TextLink href="/decouvrir/histoire">Lire l’histoire et les origines</TextLink>
            <TextLink href="/decouvrir">Carte d’identité du village</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
