"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

const FACTS = [
  { k: "≈ 80 m", v: "Chutes jumelles du Nkam" },
  { k: "Canton Mbara", v: "Baré-Bakem · Littoral" },
  { k: "1150", v: "Fondation Mbo Njeukeu" },
  { k: "2 h 45", v: "Depuis Douala (axe N5)" },
];

export function EditorialIntro({
  label,
  headline,
  left,
  right,
  image,
}: {
  label: string;
  headline: string;
  left: string;
  right: string;
  image: string;
}) {
  return (
    <section id="destination-intro" className="scroll-mt-16 bg-cream py-16 sm:py-24">
      <Container wide className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:aspect-[5/6] lg:max-h-[540px]">
            <Image
              src={image}
              alt="Forêt tropicale brumeuse autour d’Ekom-Nkam"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-7">
          <SectionLabel>{label}</SectionLabel>
          <TextReveal as="h2" text={headline} className="display-section max-w-2xl text-forest" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <p className="text-base leading-relaxed text-muted">{left}</p>
            <p className="text-base leading-relaxed text-muted">{right}</p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-ink/12 py-6 sm:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.k}>
                <dt className="font-display text-2xl font-light text-forest">{fact.k}</dt>
                <dd className="mt-1 text-xs text-muted">{fact.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-8">
            <TextLink href="/decouvrir">Carte d’identité du village</TextLink>
            <TextLink href="/decouvrir/histoire">Lire l’histoire</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
