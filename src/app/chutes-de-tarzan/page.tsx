import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { GalleryGrid } from "@/components/shared/GalleryGrid";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getChutesDoc, getGallery } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

const doc = getChutesDoc();

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/chutes-de-tarzan",
  image: "/images/chutes/scene-chute.jpg",
});

export default function ChutesPage() {
  const gallery = getGallery().filter((item) => item.category === "chutes" || item.category === "paysage");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: "Chutes d’Ekom-Nkam",
          alternateName: "Chutes de Tarzan",
          description: doc.description,
          url: `${getSiteUrl()}/chutes-de-tarzan`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ekom-Nkam",
            addressRegion: "Littoral",
            addressCountry: "CM",
          },
        }}
      />
      <PageHero
        title={doc.title}
        description={doc.description}
        image="/images/chutes/ekom-nkam-10.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <MarkdownBody content={doc.content} />
        <div className="relative aspect-[4/5] max-h-[640px] overflow-hidden bg-sand">
          <Image
            src="/images/chutes/scene-plateforme.jpg"
            alt="Plateforme face aux chutes d’Ekom-Nkam"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>
      </Container>
      <Container wide className="pb-20">
        <h2 className="mb-8 font-display text-3xl font-light text-forest sm:text-4xl">
          Galerie des chutes
        </h2>
        <GalleryGrid items={gallery.slice(0, 6)} />
        <div className="mt-12">
          <ButtonLink href="/contact">Réserver une visite</ButtonLink>
        </div>
      </Container>
    </>
  );
}
