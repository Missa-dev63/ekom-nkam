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
      <Container wide className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-sand shadow-[0_14px_40px_rgba(24,34,44,0.09)] lg:aspect-[5/6] lg:max-h-[560px]">
            <Image
              src="/images/nature/forest-fog-ekom.jpg"
              alt="Forêt tropicale brumeuse d’Ekom-Nkam dans le canton Mbara"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/85 px-4 py-2.5 text-xs font-medium text-ink shadow-sm backdrop-blur-md">
              Canton Mbara · Baré-Bakem · Littoral
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionLabel>Histoire et origines</SectionLabel>
          <TextReveal
            as="h2"
            text="Ekom-Nkam, don des chutes d’Ekom"
            className="display-section max-w-2xl text-ink"
          />

          <p className="mt-5 font-display text-xl font-light italic leading-snug text-earth sm:text-2xl">
            « Eti mi EKOM ngô ! » — Ça m’étonne : le fleuve Nkam devenu merveilleux.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Village millénaire du grand peuple <strong className="text-ink">Sawa Ngo ni Essongo</strong>, Ekom-Nkam
              naît vers <strong className="text-ink">1150</strong> lorsqu’un chasseur de la famille{" "}
              <strong className="text-ink">Mbo Njeukeu</strong>, suivant un grondement sourd dans la forêt, écarte les
              feuillages et découvre le gouffre vertigineux des chutes jumelles.
            </p>
            <p className="text-sm leading-relaxed text-muted sm:text-base">
              Du <em>Rio dos Camarões</em> (1472) à la route caravanière pavée et aux vestiges du{" "}
              <strong className="text-ink">pont allemand détruit en 1918</strong>, la mémoire du village — transmise
              autour du feu et portée par l’historien <strong className="text-ink">Olivier Küntz Ebong</strong> — unit
              fierté Sawa et patrimoine du Littoral.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MILESTONES.map((item) => (
              <div
                key={item.date}
                className="rounded-2xl border border-forest/12 bg-sand/90 p-3.5 transition hover:border-forest/30 hover:bg-sand"
              >
                <dt className="font-mono text-sm font-bold text-forest">{item.date}</dt>
                <dd className="mt-1 text-xs leading-snug text-ink/85">{item.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <TextLink href="/decouvrir/histoire">Lire l’histoire</TextLink>
            <TextLink href="/decouvrir">Carte d’identité</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
