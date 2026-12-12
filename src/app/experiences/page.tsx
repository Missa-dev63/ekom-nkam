import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { getExperiences } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Expériences à Ekom-Nkam",
  description:
    "Visite guidée des chutes, randonnée, culture, gastronomie, photographie et excursions depuis Douala ou Nkongsamba.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  const experiences = getExperiences();

  return (
    <>
      <PageHero
        title="Expériences & Parcours"
        description="De la graine au koki, cueillette du vin de palme, randonnées guidées dans la localité et immersion aux chutes de Tarzan."
        image="/images/nature/forest-fog-ekom.jpg"
        tone="forest"
      />
      <Container wide className="divide-y divide-forest/15 py-16">
        {experiences.map((exp, index) => (
          <Link
            key={exp.slug}
            href={`/experiences/${exp.slug}`}
            className="group grid grid-cols-12 items-center gap-4 px-2 py-7 transition-colors hover:bg-sand/60"
          >
            <span className="label-caps col-span-2 text-earth">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="relative hidden aspect-[4/3] overflow-hidden rounded-[2px] md:col-span-2 md:block">
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="180px"
              />
            </div>
            <div className="col-span-8 md:col-span-7">
              <h2 className="font-display text-2xl text-forest transition group-hover:translate-x-1 sm:text-3xl">
                {exp.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{exp.summary}</p>
              <p className="label-caps mt-2 text-earth">
                {exp.duration} · {exp.difficulty}
              </p>
            </div>
            <span className="col-span-2 text-right transition group-hover:translate-x-1 md:col-span-1">
              →
            </span>
          </Link>
        ))}
      </Container>
      <Container className="pb-16">
        <TextLink href="/contact">Réserver une expérience</TextLink>
      </Container>
    </>
  );
}
