"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { duration, easeOutExpo, heroItem, staggerContainer } from "@/lib/motion";

export function PageHero({
  title,
  description,
  image,
  tone = "forest",
}: {
  title: string;
  description?: string;
  image?: string;
  tone?: "forest" | "cream" | "ink" | "earth";
}) {
  const reduce = useReducedMotion();
  const tones = {
    forest: "bg-gradient-to-b from-[#0ea5e9] to-[#0284c7] text-white",
    cream: "bg-cream text-forest",
    ink: "bg-ink text-cream",
    earth: "bg-earth text-white",
  };

  return (
    <section className={cn("relative overflow-hidden", tones[tone], image && "min-h-[48vh]")}>
      {image ? (
        <>
          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: easeOutExpo }}
          >
            <Image
              src={image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1280px"
              priority
            />
          </motion.div>
          <div className="absolute inset-0 bg-ink/80" />
        </>
      ) : null}
      <Container wide className="relative pb-16 pt-28 sm:pb-24 sm:pt-36">
        <motion.div
          initial={false}
          animate="show"
          variants={
            reduce
              ? undefined
              : {
                  ...staggerContainer,
                  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
                }
          }
        >
          <motion.div variants={reduce ? undefined : heroItem} className="overflow-hidden">
            <h1
              className={cn(
                "display-section max-w-4xl",
                tone === "cream" && !image ? "text-forest" : "text-cream",
              )}
            >
              {title}
            </h1>
          </motion.div>
          {description ? (
            <motion.p
              variants={reduce ? undefined : heroItem}
              className={cn(
                "mt-5 max-w-2xl text-base leading-relaxed sm:text-lg",
                image || tone !== "cream" ? "text-cream" : "text-muted",
              )}
              transition={{ duration: duration.base, ease: easeOutExpo }}
            >
              {description}
            </motion.p>
          ) : null}
        </motion.div>
      </Container>
    </section>
  );
}
