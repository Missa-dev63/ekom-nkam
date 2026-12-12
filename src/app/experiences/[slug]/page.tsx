import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { getExperience, getExperiences } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getExperiences().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) return {};
  return createMetadata({
    title: experience.title,
    description: experience.summary,
    path: `/experiences/${experience.slug}`,
    image: experience.image,
  });
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) notFound();

  return (
    <>
      <PageHero title={experience.title} description={experience.summary} />
      <Container className="grid gap-10 py-14 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-sand">
          <Image
            src={experience.image}
            alt={experience.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <div className="flex flex-wrap gap-2">
            <Badge>{experience.duration}</Badge>
            <Badge tone="earth">{experience.difficulty}</Badge>
            <Badge tone="leaf">{experience.priceFrom}</Badge>
          </div>
          <p className="mt-5 text-base leading-relaxed text-muted">{experience.body}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-xl text-forest">Inclus</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                {experience.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-xl text-forest">Non inclus</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                {experience.excludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-8">
            <ButtonLink href="/contact">Réserver cette expérience</ButtonLink>
          </div>
        </div>
      </Container>
    </>
  );
}
