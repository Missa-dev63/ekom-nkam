"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";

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
  const containerRef = useRef<HTMLDivElement>(null);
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

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);

  return (
    <section
      ref={containerRef}
      aria-label="Traversée photographique d’Ekom-Nkam"
      className="relative bg-ink text-cream lg:h-[240vh]"
    >
      <div className="py-14 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:py-0">
        <Container wide className="mb-6 flex items-end justify-between gap-4 sm:mb-8">
          <div>
            <p className="label-caps text-cream/55">Traversée du Moungo</p>
            <h2 className="display-section mt-2 text-cream">Un territoire, cinq visages</h2>
          </div>
          <p className="shrink-0 text-[0.65rem] uppercase tracking-[0.18em] text-cream/55 lg:hidden">
            Glissez →
          </p>
          <p className="hidden text-xs uppercase tracking-[0.2em] text-cream/50 lg:block">
            Faites défiler pour parcourir →
          </p>
        </Container>

        <div className="no-scrollbar snap-x snap-mandatory scroll-pl-5 overflow-x-auto px-5 pb-2 lg:snap-none lg:overflow-visible lg:px-10 lg:pb-0">
          <motion.div
            style={!reduce && isDesktop ? { x } : undefined}
            className="flex w-max gap-4 sm:gap-6 lg:gap-10 will-change-transform"
          >
            {CHAPTERS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group block w-[82vw] shrink-0 snap-start sm:w-[58vw] lg:w-[40vw] xl:w-[36vw]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest/30 lg:aspect-[16/11]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 1024px) 80vw, 38vw"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-cream/15 pt-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-2xl font-light text-cream transition group-hover:text-moss sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-cream/65">{item.caption}</p>
                  </div>
                  <span className="shrink-0 text-[0.6875rem] uppercase tracking-[0.18em] text-cream/50">
                    {item.place}
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
