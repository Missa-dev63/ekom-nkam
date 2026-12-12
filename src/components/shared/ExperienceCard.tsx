import Image from "next/image";
import Link from "next/link";
import type { Experience } from "@/types";
import { Badge } from "@/components/ui/Badge";

export function ExperienceCard({ experience }: { experience: Experience }) {
  return (
    <Link
      href={`/experiences/${experience.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={experience.image}
          alt={experience.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          <Badge>{experience.duration}</Badge>
          <Badge tone="earth">{experience.difficulty}</Badge>
        </div>
        <h3 className="font-display text-xl text-forest">{experience.title}</h3>
        <p className="text-sm leading-relaxed text-muted">{experience.summary}</p>
        <p className="mt-auto pt-2 text-sm font-semibold text-terracotta">
          {experience.priceFrom}
        </p>
      </div>
    </Link>
  );
}
