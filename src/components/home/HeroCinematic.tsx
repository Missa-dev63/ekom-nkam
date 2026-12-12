"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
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
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate h-[100svh] min-h-[620px] overflow-hidden bg-ink text-cream"
      aria-label="Introduction destination Ekom-Nkam"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y: imgY, scale: imgScale }}
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1.02 }}
        transition={{ duration: 1.8, ease: easeOutExpo }}
      >
        <Image
          src={HERO_IMAGE}
          alt="Vue aérienne des chutes d’Ekom-Nkam et de la forêt tropicale du Moungo"
          fill
          priority
          quality={90}
          className="object-cover object-center"
          sizes="100vw"
        />
      </motion.div>

      {/* Voile photographique très doux, sans lourdeur */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(14,17,15,0.72) 0%, rgba(14,17,15,0.22) 45%, rgba(14,17,15,0.38) 100%)",
        }}
      />

      <motion.div
        className="relative z-10 flex h-full flex-col justify-end"
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
      >
        <Container wide className="pb-12 pt-28 sm:pb-16">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
            className="label-caps text-cream/80"
          >
            Littoral · Moungo · Cameroun
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.08, ease: easeOutExpo }}
            className="display-hero mt-4 text-cream"
          >
            {title}
          </motion.h1>

          <div className="mt-8 flex flex-col justify-between gap-8 border-t border-cream/25 pt-6 sm:flex-row sm:items-end">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.18, ease: easeOutExpo }}
              className="max-w-lg font-display text-xl italic text-cream/90 sm:text-2xl"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.26, ease: easeOutExpo }}
              className="flex flex-wrap items-center gap-8"
            >
              <Link
                href={primaryCta.href}
                className="border border-cream/70 px-7 py-3.5 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-cream transition duration-300 hover:bg-cream hover:text-ink"
              >
                {primaryCta.label}
              </Link>
              <Link
                href={secondaryCta.href}
                className="border-b border-cream/50 pb-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-cream/90 transition hover:border-cream hover:text-cream"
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
