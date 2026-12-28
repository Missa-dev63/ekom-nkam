"use client";

import Image from "next/image";
import Link from "next/link";
import experiencesData from "../../../content/experiences.json";
import type { Experience } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const experiences = (experiencesData as Experience[]).slice(0, 6);

export function ExperiencesEditorial() {
  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container wide>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <Reveal>
            <SectionLabel>Expériences sur mesure</SectionLabel>
            <h2 className="display-section max-w-3xl text-ink">À vivre sur place</h2>
            <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
              Visites guidées, randonnées, immersion culturelle, atelier koki et excursions depuis Douala.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <TextLink href="/experiences">Toutes les expériences</TextLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <Reveal key={exp.slug} delay={index * 0.04}>
              <Link
                href={`/experiences/${exp.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-[0_8px_28px_rgba(24,34,44,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(24,34,44,0.1)]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[0.7rem] font-semibold text-ink shadow-xs backdrop-blur-md">
                    {exp.duration}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-forest">
                    {exp.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
                    {exp.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink/8 pt-3.5">
                    <span className="text-xs font-semibold text-earth">{exp.priceFrom}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest transition-transform duration-200 group-hover:translate-x-1">
                      Découvrir →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
