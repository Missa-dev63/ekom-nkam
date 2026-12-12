"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { getGallery } from "@/lib/content-json";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const spans = [
  "col-span-6 md:col-span-7 md:row-span-2",
  "col-span-6 md:col-span-5",
  "col-span-6 md:col-span-5",
  "col-span-6 md:col-span-4",
  "col-span-6 md:col-span-4",
  "col-span-6 md:col-span-4",
];

export function GalleryAsymmetric() {
  const items = getGallery().slice(0, 6);

  return (
    <section className="bg-ink py-[clamp(4rem,9vw,7.5rem)] text-cream">
      <Container wide>
        <Reveal>
          <SectionLabel light>Regard photographique</SectionLabel>
          <h2 className="display-section max-w-2xl">La destination en images</h2>
        </Reveal>
        <Stagger className="gallery-masonry mt-10 auto-rows-[180px] md:auto-rows-[240px]" delay={0.08}>
          {items.map((item, i) => (
            <StaggerItem
              key={item.src}
              variant="clip"
              className={cn("group relative overflow-hidden rounded-[2px]", spans[i] || "col-span-6")}
            >
              <Link href="/galerie" className="block h-full w-full" aria-label={`Voir dans la galerie : ${item.alt}`}>
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.07 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 40vw"
                  />
                </motion.div>
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent p-3.5 label-caps text-[0.65rem] text-cream opacity-100 transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {item.alt}
                </figcaption>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-8" delay={0.12}>
          <TextLink href="/galerie" light>
            Voir toute la galerie
          </TextLink>
        </Reveal>
      </Container>
    </section>
  );
}
