"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SmoothImage } from "@/components/ui/SmoothImage";
import { cn } from "@/lib/cn";

const CHAPTERS = [
  {
    src: "/images/chutes/melong/melong-03.jpg",
    title: "Les chutes jumelles",
    place: "Nkam · 80 m",
    caption: "Un gouffre volcanique sculpté dans la forêt sempervirente.",
    href: "/chutes-de-tarzan",
  },
  {
    src: "/images/chutes/melong/melong-08.jpg",
    title: "La vallée d’Éham",
    place: "Baré-Bakem",
    caption: "Orchidées sauvages, embruns matinaux et sanctuaires Sawa.",
    href: "/decouvrir/nature",
  },
  {
    src: "/images/lieux/mont-manengouba-02.jpg",
    title: "Le mont Manengouba",
    place: "2 411 m",
    caption: "Hauts plateaux volcaniques et lacs jumeaux aux portes du village.",
    href: "/a-voir",
  },
  {
    src: "/images/gastronomie/vin-palme-frais.jpg",
    title: "Le vin de palme",
    place: "Palmeraies",
    caption: "De la cueillette matinale jusqu’à la dégustation à la calebasse.",
    href: "/experiences/vin-de-palme-et-terroir",
  },
  {
    src: "/images/gastronomie/koki-hd-1.jpg",
    title: "La table du koki",
    place: "Terroir Mbo’o",
    caption: "De la graine de cornille au feu de bois, en feuilles de bananier.",
    href: "/experiences/de-la-graine-au-koki",
  },
];

export function HorizontalShowcase() {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMobileScroll = () => {
    const el = scrollerRef.current;
    if (!el || isDesktop) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const ratio = el.scrollLeft / maxScroll;
    const nextIdx = Math.round(ratio * (CHAPTERS.length - 1));
    setActiveIndex(Math.min(CHAPTERS.length - 1, Math.max(0, nextIdx)));
  };

  const scrollToCard = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const target = (maxScroll / Math.max(1, CHAPTERS.length - 1)) * index;
    el.scrollTo({ left: target, behavior: "smooth" });
    setActiveIndex(index);
  };

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);

  return (
    <section
      ref={containerRef}
      aria-label="Traversée photographique d’Ekom-Nkam"
      className="relative bg-sand text-ink lg:h-[220vh]"
    >
      <div className="py-14 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <Container wide className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="label-caps text-forest">Traversée du Moungo</p>
            <h2 className="display-section mt-1.5 text-ink">Un territoire, cinq visages</h2>
          </div>
        </Container>

        <div
          ref={scrollerRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar snap-x snap-mandatory scroll-pl-5 overflow-x-auto px-5 pb-4 lg:snap-none lg:overflow-visible lg:px-10 lg:pb-0"
        >
          <motion.div
            style={!reduce && isDesktop ? { x } : undefined}
            className="flex w-max gap-4 sm:gap-6 lg:gap-8 will-change-transform"
          >
            {CHAPTERS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative block w-[82vw] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-[0_12px_32px_rgba(24,34,44,0.09)] transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] sm:w-[56vw] lg:w-[36vw] xl:w-[32vw]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[4/3] lg:aspect-[16/11]">
                  <SmoothImage
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 1024px) 82vw, 36vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(24,34,44,0.82) 0%, rgba(24,34,44,0.18) 50%, rgba(24,34,44,0.05) 100%)",
                    }}
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/85 px-3 py-1 text-[0.7rem] font-semibold text-ink shadow-xs backdrop-blur-md">
                    {item.place}
                  </span>
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-medium leading-tight text-white sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">
                        {item.caption}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink shadow-md transition-transform duration-200 group-hover:translate-x-0.5 group-hover:bg-forest group-hover:text-white">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* Repères de pagination synchronisés sur mobile */}
        <div
          className="mt-4 flex items-center justify-center gap-1.5 lg:hidden"
          role="tablist"
          aria-label="Position dans le carrousel"
        >
          {CHAPTERS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Afficher ${item.title}`}
                onClick={() => scrollToCard(idx)}
                className="inline-flex items-center justify-center py-2"
              >
                <span
                  className={cn(
                    "block h-1.5 rounded-full transition-all duration-300",
                    active ? "w-6 bg-forest" : "w-1.5 bg-ink/20",
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
