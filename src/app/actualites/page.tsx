import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { getArticles } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Actualités",
  description: "Carnets, actualités et conseils pour visiter Ekom-Nkam et le Moungo.",
  path: "/actualites",
});

export default function ActualitesPage() {
  const articles = getArticles();

  return (
    <>
      <PageHero
        title="Carnets & Actualités"
        description="Notes de terrain, saisons et conseils pour préparer votre séjour dans le Moungo."
        image="/images/lieux/mont-manengouba-02.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-10 py-16 md:grid-cols-2">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/actualites/${article.slug}`}
            className="group flex flex-col border-t border-ink/15 pt-6"
          >
            {article.date ? <p className="label-caps text-earth">{article.date}</p> : null}
            <h2 className="mt-2 font-display text-3xl font-light text-forest transition group-hover:text-terracotta">
              {article.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
            <span className="mt-5 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-ink">
              Lire l’article →
            </span>
          </Link>
        ))}
      </Container>
    </>
  );
}
