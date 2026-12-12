import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { ButtonLink } from "@/components/ui/Button";
import { getPracticalDoc } from "@/lib/content";
import { getSiteConfig } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

const doc = getPracticalDoc();

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/informations-pratiques",
});

export default function InfosPage() {
  const site = getSiteConfig();

  return (
    <>
      <PageHero
        title={doc.title}
        description={doc.description}
        image="/images/chutes/melong/melong-03.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <MarkdownBody content={doc.content} />
        </div>
        <div className="space-y-6 lg:col-span-6">
          <GoogleMapEmbed mapsLink={site.mapsLink} defaultView="cameroon" />
          <ButtonLink href="/contact" className="w-full">
            Contacter un guide local
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
