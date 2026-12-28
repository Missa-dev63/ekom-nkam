"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";

export function CultureMagazine() {
  return (
    <section className="bg-cream py-[clamp(4rem,9vw,7.5rem)]">
      <Container wide className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal
          className="relative aspect-[4/3] max-h-[540px] w-full overflow-hidden rounded-3xl shadow-[0_14px_40px_rgba(24,34,44,0.09)] lg:col-span-6 lg:aspect-[5/6]"
          variant="clip"
        >
          <ParallaxMedia speed={0.09} scaleFrom={1.12} scaleTo={1.02}>
            <Image
              src="/images/culture/sawa/danseuses-trad-2.jpg"
              alt="Femmes camerounaises en tenue traditionnelle lors d’une danse patrimoniale"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </ParallaxMedia>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.08} variant="slide-left">
          <SectionLabel>Patrimoine &amp; Légende</SectionLabel>
          <TextReveal
            as="h2"
            text="Eti mi EKOM ngô — le Nkam qui étonne"
            className="display-section text-ink"
            delay={0.05}
          />
          <p className="mt-5 text-base leading-relaxed text-muted">
            La légende du chasseur Mbo Njeukeu donne son nom au village. Autour : danses
            patrimoniales, clans, hospitalité Sawa et respect des lieux sacrés.
          </p>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Ngono, Mbelè, artisanat, Ngondo — un territoire culturel à aborder avec des médiateurs
            locaux, jamais comme un spectacle.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TextLink href="/decouvrir/histoire">Lire la légende</TextLink>
            <TextLink href="/decouvrir/peuples-et-culture">Découvrir la culture</TextLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
