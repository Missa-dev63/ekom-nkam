"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Clock, Compass, MapPin, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { easeOutExpo } from "@/lib/motion";

const HERO_IMAGE = "/images/hero/hero-drone.jpg";

export function HeroCinematic({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: {
  title: string;
  subtitle: string;
  lead?: string;
  slides?: unknown;
  image?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enableParallax = !reduce && isDesktop;
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-cream sm:h-[100svh] sm:min-h-[620px]"
      aria-label="Introduction destination Ekom-Nkam"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={enableParallax ? { y: imgY, scale: imgScale } : undefined}
        initial={false}
        animate={{ scale: 1.02 }}
        transition={{ duration: 1.8, ease: easeOutExpo }}
      >
        <Image
          src={HERO_IMAGE}
          alt="Vue aérienne des chutes d’Ekom-Nkam et de la forêt tropicale du Moungo"
          fill
          priority
          quality={75}
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 1280px"
        />
      </motion.div>

      {/* Voile photographique très doux, sans lourdeur */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(14,17,15,0.82) 0%, rgba(14,17,15,0.3) 45%, rgba(14,17,15,0.45) 100%)",
        }}
      />

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end"
        style={enableParallax ? { y: textY, opacity: textOpacity } : undefined}
      >
        <Container wide className="pb-8 pt-24 sm:pb-12 sm:pt-28">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-moss" aria-hidden />
            <span>Littoral · Moungo · Cameroun</span>
          </motion.div>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.08, ease: easeOutExpo }}
            className="display-hero mt-4 text-white"
          >
            {title}
          </motion.h1>

          <div className="mt-5 flex flex-col justify-between gap-6 sm:mt-7 sm:flex-row sm:items-end sm:gap-8">
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.18, ease: easeOutExpo }}
              className="max-w-lg font-display text-lg italic leading-snug text-white/90 sm:text-2xl"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.26, ease: easeOutExpo }}
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Link
                href={primaryCta.href}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-center text-sm font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(30,120,180,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta active:scale-[0.98]"
              >
                {primaryCta.label} →
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/35 bg-white/15 px-6 py-3.5 text-center text-sm font-semibold tracking-tight text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-ink active:scale-[0.98]"
              >
                {secondaryCta.label}
              </Link>
            </motion.div>
          </div>

          {/* Barre Bento d'accès rapide */}
          <div className="mt-7 grid grid-cols-3 gap-2 sm:mt-10 sm:max-w-2xl sm:gap-3">
            <div className="rounded-2xl border border-white/20 bg-white/12 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
              <div className="flex items-center gap-1.5 text-[0.65rem] font-medium text-moss sm:text-xs">
                <Waves className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>Chutes</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">80 mètres</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/12 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
              <div className="flex items-center gap-1.5 text-[0.65rem] font-medium text-moss sm:text-xs">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>Depuis Douala</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">~2 h 30</p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/12 px-3 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
              <div className="flex items-center gap-1.5 text-[0.65rem] font-medium text-moss sm:text-xs">
                <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden />
                <span>Accueil</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">Guides locaux</p>
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
