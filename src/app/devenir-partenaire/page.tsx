import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getPartnerDoc } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const doc = getPartnerDoc();

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/devenir-partenaire",
});

export default function PartnerPage() {
  return (
    <>
      <PageHero
        title={doc.title}
        description={doc.description}
        image="/images/lieux/mont-manengouba-12.jpg"
        tone="forest"
      />
      <Container wide className="max-w-4xl space-y-10 py-16">
        <MarkdownBody content={doc.content} />
        <ButtonLink href="/contact">Rejoindre l’initiative</ButtonLink>
      </Container>
    </>
  );
}
