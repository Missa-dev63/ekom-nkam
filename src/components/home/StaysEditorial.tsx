"use client";

import Image from "next/image";
import { getStays } from "@/lib/content-json";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { whatsappLink } from "@/lib/whatsapp";

export function StaysEditorial() {
  const stays = getStays().slice(0, 3);
  const [featured, ...rest] = stays;

  return (
    <section className="bg-sand py-16 sm:py-24">
      <Container wide>
        <Reveal>
          <SectionLabel>Escales &amp; Maisons</SectionLabel>
          <TextReveal
            as="h2"
            text="Où dormir près d’Ekom-Nkam"
            className="display-section max-w-3xl text-forest"
          />
          <p className="mt-4 max-w-2xl font-display text-xl italic text-muted">
            Les hébergements sont principalement situés à Nkongsamba, Melong et Mbouroukou.
          </p>
        </Reveal>

        {featured ? (
          <Reveal className="mt-12 grid items-center gap-10 lg:grid-cols-12" delay={0.06}>
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
              <ParallaxMedia speed={0.08} scaleFrom={1.1} scaleTo={1.01}>
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </ParallaxMedia>
            </div>
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="label-caps text-earth">{featured.zone}</p>
              <h3 className="mt-3 font-display text-3xl font-light text-forest sm:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-3 text-sm text-muted">{featured.distanceNote}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{featured.description}</p>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-forest">
                {featured.priceFrom}
              </p>
              <div className="mt-7">
                <ButtonLink
                  href={whatsappLink(`Bonjour, informations sur ${featured.name}`)}
                  external
                >
                  Demander une disponibilité
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-14 grid gap-10 border-t border-ink/10 pt-12 md:grid-cols-2 md:gap-12">
          {rest.map((stay, i) => (
            <Reveal key={stay.slug} delay={i * 0.08} variant="fade-up" className="group">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={stay.image}
                  alt={stay.name}
                  fill
                  className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-light text-forest">{stay.name}</h3>
                  <p className="mt-1 text-sm text-muted">{stay.zone}</p>
                </div>
                <span className="text-xs font-medium text-earth">
                  {stay.priceFrom}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <TextLink href="/ou-dormir">Voir tous les hébergements</TextLink>
        </div>
      </Container>
    </section>
  );
}
