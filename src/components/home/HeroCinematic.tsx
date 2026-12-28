"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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
        <Container wide className="pb-10 pt-24 sm:pb-16 sm:pt-28">
          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="label-caps text-cream/80"
          >
            Littoral · Moungo · Cameroun
          </motion.p>

          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.08, ease: easeOutExpo }}
            className="display-hero mt-3 text-cream sm:mt-4"
          >
            {title}
          </motion.h1>

          <div className="mt-6 flex flex-col justify-between gap-6 border-t border-cream/25 pt-5 sm:mt-8 sm:flex-row sm:items-end sm:gap-8 sm:pt-6">
            <motion.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.18, ease: easeOutExpo }}
              className="max-w-lg font-display text-lg italic leading-snug text-cream/90 sm:text-2xl"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.26, ease: easeOutExpo }}
              className="flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8"
            >
              <Link
                href={primaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center border border-cream/75 bg-cream/10 px-7 py-3.5 text-center text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-cream backdrop-blur-xs transition duration-300 hover:bg-cream hover:text-ink sm:bg-transparent"
              >
                {primaryCta.label}
              </Link>
              <Link
                href={secondaryCta.href}
                className="inline-flex min-h-[44px] items-center justify-center border-b border-cream/50 pb-1 text-center text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-cream/90 transition hover:border-cream hover:text-cream sm:min-h-0"
              >
                {secondaryCta.label}
              </Link>
            </motion.div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}
