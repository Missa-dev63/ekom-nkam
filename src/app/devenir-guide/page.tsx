import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getGuideDoc } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const doc = getGuideDoc();

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/devenir-guide",
});

export default function GuidePage() {
  return (
    <>
      <PageHero title={doc.title} description={doc.description} />
      <Container className="space-y-8 py-14">
        <MarkdownBody content={doc.content} />
        <ButtonLink href="/contact">Proposer mes services</ButtonLink>
      </Container>
    </>
  );
}
