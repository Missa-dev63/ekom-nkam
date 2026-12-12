import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { getLegalDoc } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const doc = getLegalDoc("mentions-legales");

export const metadata = createMetadata({
  title: doc.title,
  description: doc.description,
  path: "/mentions-legales",
});

export default function MentionsPage() {
  return (
    <>
      <PageHero title={doc.title} />
      <Container className="py-14">
        <MarkdownBody content={doc.content} />
      </Container>
    </>
  );
}
