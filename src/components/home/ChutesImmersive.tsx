"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { ParallaxMedia } from "@/components/ui/ParallaxMedia";
import { duration, easeOutExpo } from "@/lib/motion";

const facts = [
  { k: "≈ 80 m", v: "Chutes jumelles majeures" },
  { k: "Nkam · Éham", v: "Fleuve, gouffre et forêt" },
  { k: "1980s", v: "Greystoke / Forêt de Tarzan" },
];

export function ChutesImmersive() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0.1, 0.45], [32, 0]);
  const contentOpacity = useTransform(scrollYProgress, [0.05, 0.3], [0.65, 1]);

  return (
    <section ref={ref} className="relative min-h-[85svh] overflow-hidden bg-ink text-cream">
      <ParallaxMedia speed={0.16} scaleFrom={1.18} scaleTo={1.05}>
        <Image
          src="/images/chutes/melong/melong-07.jpg"
          alt="Cascades d’Ekom-Nkam dans leur hauteur"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </ParallaxMedia>
      <div className="absolute inset-0 bg-ink/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/50" />
      <Container wide className="relative flex min-h-[85svh] flex-col justify-end py-16">
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}>
          <Reveal variant="fade">
            <p className="label-caps text-moss">Attraction majeure</p>
          </Reveal>
          <TextReveal
            as="h2"
            text="Les chutes de Tarzan"
            className="display-section mt-3 max-w-3xl"
            delay={0.05}
          />
          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream sm:text-lg">
              Brume, falaise volcanique et forêt dense. La chute « mâle » (Nkam) coule toute l’année ;
              la « femelle » (Oham / Éham) s’affirme surtout en saison des pluies.
            </p>
          </Reveal>
        </motion.div>
        <Stagger className="mt-10 grid gap-6 border-t border-cream/30 pt-8 sm:grid-cols-3" delay={0.15}>
          {facts.map((fact) => (
            <StaggerItem key={fact.k}>
              <motion.p
                className="font-display text-2xl text-cream"
                initial={reduce ? false : { opacity: 0.4 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: duration.base, ease: easeOutExpo }}
              >
                {fact.k}
              </motion.p>
              <p className="label-caps mt-2 text-cream">{fact.v}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal delay={0.2} className="mt-8">
          <TextLink href="/chutes-de-tarzan" light>
            Découvrir les chutes
          </TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
