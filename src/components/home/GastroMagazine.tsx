"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

export function GastroMagazine() {
  return (
    <section className="bg-sand py-16 sm:py-24">
      <Container wide className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="order-2 lg:order-1 lg:col-span-5">
          <SectionLabel>Table du Moungo</SectionLabel>
          <TextReveal
            as="h2"
            text="De la graine au koki & vin de palme"
            className="display-section text-ink"
          />
          <p className="mt-5 text-base leading-relaxed text-muted">
            Du tri des graines de cornille au pressage traditionnel de l’huile rouge et à la cuisson
            en feuilles de bananier, découvrez le geste ancestral du <strong className="text-ink">koki</strong>. Au
            matin, suivez aussi nos récolteurs pour le parcours complet du{" "}
            <strong className="text-ink">vin de palme</strong>, de l’arbre jusqu’à la table.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TextLink href="/gastronomie">Découvrir les parcours</TextLink>
            <TextLink href="/experiences/de-la-graine-au-koki">Atelier koki</TextLink>
          </div>
        </Reveal>
        <div className="order-1 grid grid-cols-2 gap-3 sm:gap-4 lg:order-2 lg:col-span-7">
          <div className="group relative col-span-2 aspect-[16/9] max-h-[360px] overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_rgba(24,34,44,0.08)]">
            <Image
              src="/images/gastronomie/koki-hd-1.jpg"
              alt="Koki traditionnel du Moungo préparé en feuilles de bananier"
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(24,34,44,0.07)]">
            <Image
              src="/images/gastronomie/vin-palme-cameroon.jpg"
              alt="Récolte traditionnelle du vin de palme au Cameroun"
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 50vw, 28vw"
            />
          </div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(24,34,44,0.07)]">
            <Image
              src="/images/gastronomie/koki-graines.jpg"
              alt="Graines de cornille pour la préparation du koki"
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 50vw, 28vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
