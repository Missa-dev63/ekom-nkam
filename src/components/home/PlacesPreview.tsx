"use client";

import Image from "next/image";
import Link from "next/link";
import { getLieux } from "@/lib/content-json";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";

export function PlacesPreview() {
  const lieux = getLieux().slice(0, 4);

  return (
    <section className="bg-sand py-[clamp(4rem,9vw,7.5rem)]">
      <Container wide>
        <Reveal>
          <SectionLabel>Territoire · Moungo</SectionLabel>
          <TextReveal
            as="h2"
            text="La destination, pas seulement les chutes."
            className="display-section max-w-3xl text-forest"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Cascades, village, sentiers communaux et bases d’excursion dans le Moungo.
          </p>
        </Reveal>
        <Stagger className="mt-10 divide-y divide-forest/15 border-y border-forest/15" delay={0.08}>
          {lieux.map((lieu, index) => (
            <StaggerItem key={lieu.slug} variant="slide-left">
              <Link
                href={lieu.href}
                className="group grid grid-cols-12 items-center gap-4 px-2 py-6 transition-colors duration-300 hover:bg-cream/70 sm:px-3"
              >
                <span className="label-caps col-span-2 text-earth sm:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="col-span-8 sm:col-span-7 md:col-span-7">
                  <h3 className="font-display text-xl text-forest transition duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                    {lieu.title}
                  </h3>
                  <p className="mt-1 hidden text-sm text-muted sm:block">{lieu.summary}</p>
                  <p className="mt-1 text-xs font-medium text-earth">{lieu.zone}</p>
                </div>
                <div className="relative col-span-3 hidden aspect-[16/10] overflow-hidden rounded-[2px] bg-forest/10 md:block">
                  <Image
                    src={lieu.image}
                    alt={lieu.title}
                    fill
                    className="object-cover transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="280px"
                  />
                </div>
                <span className="col-span-2 text-right text-forest transition duration-300 group-hover:translate-x-1 group-hover:text-terracotta sm:col-span-1">
                  →
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8" delay={0.1}>
          <TextLink href="/a-voir">Voir tous les lieux</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
