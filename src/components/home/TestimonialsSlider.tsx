"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo } from "@/lib/motion";

const AUTOPLAY_MS = 6500;

export function TestimonialsSlider({
  items,
}: {
  items: { quote: string; author: string; role: string }[];
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = items[index] ?? items[0];

  const prev = useCallback(() => {
    setIndex((value) => (value - 1 + items.length) % items.length);
  }, [items.length]);

  const next = useCallback(() => {
    setIndex((value) => (value + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    if (reduce || paused || items.length < 2) return;
    const id = window.setTimeout(() => {
      setIndex((value) => (value + 1) % items.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, items.length, paused, reduce]);

  if (!current) return null;

  return (
    <section
      className="bg-sand py-[clamp(4rem,9vw,7.5rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container wide>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionLabel>Récits de voyageurs</SectionLabel>
            <h2 className="display-section max-w-xl text-forest">Ils ont vécu Ekom-Nkam</h2>
          </Reveal>
          {items.length > 1 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Témoignage précédent"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Témoignage suivant"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          ) : null}
        </div>

        <div className="relative mt-8 min-h-[12rem] overflow-hidden sm:mt-10 sm:min-h-[14rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.blockquote
              key={`${index}-${current.author}`}
              className="max-w-4xl"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -14 }}
              transition={{ duration: duration.fast, ease: easeOutExpo }}
            >
              <p className="display-quote text-forest">« {current.quote} »</p>
              <div className="mt-6 sm:mt-8">
                <p className="font-semibold text-forest">{current.author}</p>
                <p className="label-caps mt-1 text-muted">{current.role}</p>
              </div>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-6 flex items-center gap-2 sm:mt-10 sm:gap-2.5" role="tablist" aria-label="Sélectionner un témoignage">
            {items.map((item, i) => (
              <button
                key={item.author + i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Témoignage ${i + 1}`}
                onClick={() => setIndex(i)}
                className="inline-flex items-center py-3"
              >
                <span
                  className={cn(
                    "block h-1.5 overflow-hidden rounded-full transition-all duration-300",
                    i === index ? "w-14 bg-forest/20" : "w-8 bg-forest/20 hover:bg-forest/40",
                  )}
                >
                  {i === index ? (
                    reduce || paused ? (
                      <span className="block h-full w-full bg-terracotta" />
                    ) : (
                      <motion.span
                        key={`bar-${index}`}
                        className="block h-full origin-left bg-terracotta"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                      />
                    )
                  ) : null}
                </span>
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
