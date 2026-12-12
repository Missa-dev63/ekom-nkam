import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getDecouvrirDoc } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const doc = getDecouvrirDoc("peuples-et-culture");

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/decouvrir/peuples-et-culture",
});

const dancePhotos = [
  {
    src: "/images/culture/sawa/danseuses-trad-2.jpg",
    caption: "Danses patrimoniales et tenues de fête",
  },
  {
    src: "/images/culture/sawa/danseuse-oroko.jpg",
    caption: "Parures traditionnelles, calebasse et plantains",
  },
  {
    src: "/images/culture/sawa/danseuses-trad-3.jpg",
    caption: "Tissus traditionnels et coiffes de cérémonie",
  },
];

export default function CulturePage() {
  return (
    <>
      <PageHero
        title={doc.title}
        description={doc.description}
        image="/images/culture/sawa/danseuses-trad-2.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MarkdownBody content={doc.content} />
          <div className="mt-10">
            <ButtonLink href="/contact">Réserver une immersion culturelle</ButtonLink>
          </div>
        </div>
        <aside className="space-y-6 lg:col-span-5">
          {dancePhotos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden border-t border-ink/15 pt-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover object-top"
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
