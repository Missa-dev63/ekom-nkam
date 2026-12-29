"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import experiencesData from "../../../content/experiences.json";
import type { Experience } from "@/types";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { cn } from "@/lib/cn";

const experiences = (experiencesData as Experience[]).slice(0, 6);

type FilterKey = "all" | "nature" | "table" | "culture";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tout" },
  { key: "nature", label: "Chutes & Nature" },
  { key: "table", label: "Table" },
  { key: "culture", label: "Culture" },
];

function matchesFilter(exp: Experience, filter: FilterKey): boolean {
  if (filter === "all") return true;
  const hay = `${exp.slug} ${exp.title} ${exp.summary}`.toLowerCase();
  if (filter === "table") return hay.includes("koki") || hay.includes("palme") || hay.includes("table");
  if (filter === "culture") return hay.includes("culture") || hay.includes("artisanat");
  return hay.includes("chute") || hay.includes("randon") || hay.includes("excursion") || hay.includes("douala");
}

export function ExperiencesEditorial() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visible = useMemo(
    () => experiences.filter((exp) => matchesFilter(exp, filter)),
    [filter],
  );

  return (
    <section className="bg-cream py-16 sm:py-24">
      <Container wide>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionLabel>Expériences sur mesure</SectionLabel>
            <h2 className="display-section max-w-3xl text-ink">À vivre sur place</h2>
            <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">
              Visites guidées, randonnées, immersion culturelle, atelier koki et excursions depuis Douala.
            </p>
          </div>
          <TextLink href="/experiences">Toutes les expériences</TextLink>
        </div>

        {/* Contrôle segmenté iOS à pilule glissante */}
        <div className="mt-7 overflow-x-auto no-scrollbar pb-1">
          <div
            role="tablist"
            aria-label="Filtrer les expériences"
            className="inline-flex items-center gap-1 rounded-full bg-sand p-1"
          >
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.key)}
                  className={cn(
                    "relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="exp-filter-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-xs"
                    />
                  ) : null}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((exp) => (
            <motion.div
              key={exp.slug}
              layout
              initial={false}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            >
              <Link
                href={`/experiences/${exp.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-[0_8px_28px_rgba(24,34,44,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(24,34,44,0.1)] active:scale-[0.98]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                  <SmoothImage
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
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
