import { PageHero } from "@/components/shared/PageHero";
import { GalleryGrid } from "@/components/shared/GalleryGrid";
import { Container } from "@/components/ui/Container";
import { getGallery } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Galerie",
  description: "Photos des chutes d’Ekom-Nkam, de la forêt, des paysages et de l’ambiance du territoire.",
  path: "/galerie",
});

export default function GaleriePage() {
  return (
    <>
      <PageHero
        title="Galerie"
        description="Images originales du site. Aucune image du film Greystoke n’est reproduite."
      />
      <Container className="py-14">
        <GalleryGrid items={getGallery()} />
      </Container>
    </>
  );
}
