import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Crédits images",
  description: "Sources et licences des photographies utilisées sur le site Ekom-Nkam.",
  path: "/credits-images",
});

export default function CreditsImagesPage() {
  return (
    <>
      <PageHero
        title="Crédits images"
        description="Photographies principalement issues de Wikimedia Commons (licences Creative Commons)."
        tone="ink"
      />
      <Container className="prose-ekom max-w-3xl py-14">
        <p>
          Les images des chutes d’Ekom-Nkam, de la forêt, de la case patrimoniale de Mbouroukou et
          du koki proviennent de{" "}
          <a
            href="https://commons.wikimedia.org/wiki/Category:Ekom_Nkam_Falls"
            target="_blank"
            rel="noopener noreferrer"
          >
            Wikimedia Commons — Ekom Nkam Falls
          </a>{" "}
          et{" "}
          <a
            href="https://commons.wikimedia.org/wiki/Category:Koki_(food)"
            target="_blank"
            rel="noopener noreferrer"
          >
            Category:Koki (food)
          </a>
          .
        </p>
        <p>
          Merci aux contributeurs (notamment sous licences CC BY / CC BY-SA). Le détail fichier par
          fichier est listé dans <code>credits/IMAGES.md</code> du dépôt.
        </p>
        <p>
          Aucune image du film <em>Greystoke, la légende de Tarzan</em> n’est reproduite.
        </p>
      </Container>
    </>
  );
}
