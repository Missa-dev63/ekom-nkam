"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import experiencesData from "../../../content/experiences.json";
import type { Experience } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { duration, easeOutExpo } from "@/lib/motion";

const experiences = (experiencesData as Experience[]).slice(0, 6);

export function ExperiencesEditorial() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(experiences[0]?.slug ?? null);
  const active = experiences.find((e) => e.slug === hover) ?? experiences[0];

  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container wide>
        <Reveal>
          <SectionLabel>Expériences sur mesure</SectionLabel>
          <h2 className="display-section max-w-3xl text-forest">À vivre sur place</h2>
          <p className="mt-4 max-w-xl text-muted">
            Visite, randonnée, culture, table, photo, excursion depuis Douala.
          </p>
        </Reveal>
        <div className="relative mt-10">
          <div className="divide-y divide-forest/15 border-y border-forest/15 lg:pr-80 xl:pr-96">
            {experiences.map((exp, index) => (
              <Reveal key={exp.slug} delay={index * 0.04} variant="slide-left">
                <Link
                  href={`/experiences/${exp.slug}`}
                  className="group flex items-center gap-3.5 px-1 py-5 transition-colors duration-200 hover:bg-sand/60 sm:gap-4 sm:px-2 sm:py-6 lg:grid lg:grid-cols-12 lg:py-7"
                  onMouseEnter={() => setHover(exp.slug)}
                  onFocus={() => setHover(exp.slug)}
                >
                  <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-sand sm:h-20 sm:w-24 lg:hidden">
                    <Image
                      src={exp.image}
                      alt={exp.title}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <span className="label-caps hidden text-earth lg:col-span-2 lg:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1 lg:col-span-9">
                    <h3 className="font-display text-lg leading-snug text-forest transition duration-300 group-hover:translate-x-1.5 sm:text-2xl">
                      {exp.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted sm:text-sm md:line-clamp-none">
                      {exp.summary}
                    </p>
                  </div>
                  <span className="shrink-0 text-right text-forest transition duration-300 group-hover:translate-x-1 group-hover:text-terracotta lg:col-span-1">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="pointer-events-none absolute right-0 top-8 hidden w-56 overflow-hidden lg:block xl:w-72">
            <div className="relative aspect-[3/4]">
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.slug}
                    className="absolute inset-0"
                    initial={reduce ? false : { opacity: 0, scale: 1.08, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 1.04, y: -16 }}
                    transition={{ duration: duration.fast, ease: easeOutExpo }}
                  >
                    <Image
                      src={active.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="288px"
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>
        <Reveal className="mt-8" delay={0.1}>
          <TextLink href="/experiences">Toutes les expériences</TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
