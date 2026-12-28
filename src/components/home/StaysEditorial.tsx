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
          <Reveal
            className="mt-10 grid items-center gap-6 overflow-hidden rounded-3xl border border-ink/8 bg-white p-4 shadow-[0_12px_36px_rgba(24,34,44,0.06)] sm:p-6 lg:grid-cols-12 lg:gap-10"
            delay={0.06}
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-7">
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
            <div className="flex flex-col justify-center px-1 pb-2 lg:col-span-5 lg:px-0 lg:pb-0">
              <span className="inline-flex w-fit rounded-full bg-sand px-3 py-1 text-xs font-semibold text-forest">
                {featured.zone}
              </span>
              <h3 className="mt-3 font-display text-3xl font-medium text-ink sm:text-4xl">
                {featured.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-earth">{featured.distanceNote}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{featured.description}</p>
              <p className="mt-4 text-sm font-semibold text-ink">
                {featured.priceFrom}
              </p>
              <div className="mt-6">
                <ButtonLink
                  href={whatsappLink(`Bonjour, informations sur ${featured.name}`)}
                  external
                  className="w-full sm:w-auto"
                >
                  Demander une disponibilité
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {rest.map((stay, i) => (
            <Reveal
              key={stay.slug}
              delay={i * 0.08}
              variant="fade-up"
              className="group overflow-hidden rounded-3xl border border-ink/8 bg-white p-4 shadow-[0_8px_24px_rgba(24,34,44,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(24,34,44,0.09)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={stay.image}
                  alt={stay.name}
                  fill
                  className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                <div>
                  <h3 className="font-display text-2xl font-medium text-ink">{stay.name}</h3>
                  <p className="mt-1 text-sm text-muted">{stay.zone}</p>
                </div>
                <span className="shrink-0 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-forest">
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
