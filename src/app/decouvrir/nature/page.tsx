import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getDecouvrirDoc } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const doc = getDecouvrirDoc("nature");

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/decouvrir/nature",
});

const naturePhotos = [
  {
    src: "/images/nature/forest-fog-ekom.jpg",
    caption: "Brume matinale sur la forêt tropicale sempervirente d’Ekom-Nkam",
  },
  {
    src: "/images/lieux/mont-manengouba-02.jpg",
    caption: "Hauts plateaux volcaniques du massif du Manengouba voisin",
  },
  {
    src: "/images/nature/goliath-frog.jpg",
    caption: "Grenouille Goliath (Conraua goliath), espèce emblématique protégée",
  },
];

export default function NaturePage() {
  return (
    <>
      <PageHero
        title={doc.title}
        description={doc.description}
        image="/images/chutes/melong/melong-08.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MarkdownBody content={doc.content} />
          <div className="mt-10">
            <ButtonLink href="/experiences/randonnee-nature">
              Réserver une randonnée guidée
            </ButtonLink>
          </div>
        </div>
        <aside className="space-y-8 lg:col-span-5">
          {naturePhotos.map((photo) => (
            <figure key={photo.src} className="border-t border-ink/15 pt-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <figcaption className="mt-2.5 text-xs tracking-wide text-muted">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </aside>
      </Container>
    </>
  );
}
