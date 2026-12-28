"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { GalleryItem } from "@/types";
import { useLenisControl } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/cn";
import { easeOutExpo } from "@/lib/motion";

const CATEGORY_LABELS: Record<string, string> = {
  all: "Toutes",
  chutes: "Chutes",
  paysage: "Paysages",
  nature: "Nature",
  culture: "Culture",
  gastronomie: "Gastronomie",
  activites: "Activités",
  acces: "Accès",
  village: "Village",
};

function labelForCategory(cat: string) {
  return CATEGORY_LABELS[cat] ?? cat.charAt(0).toUpperCase() + cat.slice(1);
}

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const reduce = useReducedMotion();
  const { stop, start } = useLenisControl();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Déduplication par src au cas où le JSON contient un doublon
  const uniqueItems = useMemo(() => {
    const seen = new Set<string>();
    return items.filter((item) => {
      if (seen.has(item.src)) return false;
      seen.add(item.src);
      return true;
    });
  }, [items]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const item of uniqueItems) {
      if (item.category) set.add(item.category);
    }
    return ["all", ...Array.from(set)];
  }, [uniqueItems]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return uniqueItems;
    return uniqueItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, uniqueItems]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      stop();
      document.body.style.overflow = "hidden";
    } else {
      start();
      document.body.style.overflow = "";
    }
    return () => {
      start();
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, stop, start]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      else if (event.key === "ArrowLeft") showPrev();
      else if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div>
      {/* Filtres par catégorie */}
      <div
        className="no-scrollbar -mx-5 mb-6 flex flex-nowrap items-center gap-1 overflow-x-auto px-5 sm:mx-0 sm:mb-8 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:px-0"
        role="tablist"
        aria-label="Filtrer la galerie par catégorie"
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          const count =
            cat === "all"
              ? uniqueItems.length
              : uniqueItems.filter((item) => item.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={cn(
                "relative shrink-0 whitespace-nowrap border-b-2 px-3 py-2.5 text-[0.6875rem] font-medium uppercase tracking-[0.18em] transition-colors",
                isActive
                  ? "border-terracotta text-forest"
                  : "border-transparent text-muted hover:text-forest",
              )}
            >
              <span className="relative z-10">
                {labelForCategory(cat)} <span className="opacity-60">({count})</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Grille photo */}
      <motion.div layout className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((item, idx) => (
            <motion.figure
              layout={!reduce}
              key={item.src}
              initial={false}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: easeOutExpo }}
              className="group relative aspect-[4/3] overflow-hidden rounded-[4px] border border-forest/10 bg-sand"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block h-full w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                aria-label={`Agrandir : ${item.alt}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-cream opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden />
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-xs font-medium leading-snug text-cream opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {item.alt}
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox plein écran */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visionneuse photo"
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink/95 p-4 text-cream backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
          >
            <div
              className="flex w-full max-w-6xl items-center justify-between pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="label-caps text-cream/80">
                {lightboxIndex + 1} / {filtered.length}
                {currentItem.category ? ` · ${labelForCategory(currentItem.category)}` : ""}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fermer la visionneuse"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition hover:bg-cream hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <div
              className="relative flex w-full max-w-5xl flex-1 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Photo précédente"
                className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/60 text-cream backdrop-blur-sm transition hover:bg-cream hover:text-ink sm:-left-4"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>

              <motion.div
                key={currentItem.src}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
                className="relative h-[68vh] w-full max-w-4xl"
              >
                <Image
                  src={currentItem.src}
                  alt={currentItem.alt}
                  fill
                  className="object-contain"
                  sizes="90vw"
                  priority
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Photo suivante"
                className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 bg-ink/60 text-cream backdrop-blur-sm transition hover:bg-cream hover:text-ink sm:-right-4"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>

            <p
              className="mt-4 max-w-2xl text-center text-sm text-cream/90"
              onClick={(e) => e.stopPropagation()}
            >
              {currentItem.alt}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
