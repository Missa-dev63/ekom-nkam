"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { duration, easeOutExpo } from "@/lib/motion";

const beats = [
  {
    n: "01",
    title: "Le bruit dans la forêt",
    text: "Un chasseur Mbo Njeukeu entend un rumble continu. Il croit à une bête fabuleuse — et avance quand même.",
    image: "/images/chutes/foret-tarzan-19.jpg",
    alt: "Forêt dense autour d’Ekom-Nkam",
  },
  {
    n: "02",
    title: "Le gouffre",
    text: "Il écarte les feuillages. Un gouffre s’ouvre : le fleuve Nkam bascule en cascade.",
    image: "/images/chutes/platform-above.jpg",
    alt: "Gouffre et chute vus depuis la plateforme",
  },
  {
    n: "03",
    title: "« Eti mi EKOM ngô ! »",
    text: "Ça m’étonne ! — l’exclamation devient le nom du lieu : le Nkam étonnant, formidable, merveilleux.",
    image: "/images/chutes/melong/melong-07.jpg",
    alt: "Chutes d’Ekom-Nkam dans toute leur hauteur",
  },
  {
    n: "04",
    title: "L’installation",
    text: "Il raconte. Les siens viennent, voient, et s’installent. Naissance du village Ekom-Nkam.",
    image: "/images/lieux/case-mbouroukou.jpg",
    alt: "Cadre villageois et patrimoine local",
  },
];

export function OriginLegend() {
  const reduce = useReducedMotion();

  return (
    <section
      className="border-y border-forest/10 bg-ink py-[clamp(4rem,10vw,8rem)] text-cream"
      aria-labelledby="origin-legend-title"
    >
      <Container wide>
        <p className="label-caps text-moss">Tradition orale</p>
        <h2
          id="origin-legend-title"
          className="mt-3 max-w-2xl font-display text-3xl text-cream sm:text-4xl"
        >
          D’où vient le nom Ekom-Nkam
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream/75 sm:text-base">
          Quatre temps du récit transmis de génération en génération — le Nkam qui étonne.
        </p>

        <ol className="mt-14 space-y-16 lg:space-y-24">
          {beats.map((beat, i) => (
            <motion.li
              key={beat.n}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              initial={reduce ? false : { opacity: 0.92, y: 14 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: duration.base, delay: i * 0.04, ease: easeOutExpo }}
            >
              <div
                className={`relative aspect-[4/3] overflow-hidden lg:col-span-6 ${
                  i % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={beat.image}
                  alt={beat.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <span className="label-caps text-moss">{beat.n}</span>
                <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">{beat.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-cream/80">{beat.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
