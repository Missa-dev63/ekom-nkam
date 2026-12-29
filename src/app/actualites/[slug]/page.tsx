import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { getArticle, getArticles } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return createMetadata({
    title: article.title,
    description: article.description,
    path: `/actualites/${article.slug}`,
    image: article.image,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <PageHero
        title={article.title}
        description={article.description}
        image={article.image}
      />
      <Container className="py-12 sm:py-16">
        {article.date ? <p className="mb-6 text-sm font-medium text-earth">{article.date}</p> : null}
        <MarkdownBody content={article.content} />

        {article.gallery?.length ? (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-medium text-ink sm:text-3xl">
              En images
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {article.gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-ink/8 bg-sand"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                  {photo.alt ? (
                    <figcaption className="px-4 py-3 text-xs text-muted">
                      {photo.alt}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-12 border-t border-ink/10 pt-8">
          <TextLink href="/actualites">Toutes les actualités</TextLink>
        </div>
      </Container>
    </>
  );
}
