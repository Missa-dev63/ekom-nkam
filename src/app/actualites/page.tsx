import Image from "next/image";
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
      <Container wide className="grid gap-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/actualites/${article.slug}`}
            className="group flex flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-[0_8px_28px_rgba(34,34,34,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(34,34,34,0.1)]"
          >
            {article.image ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ) : null}
            <div className="flex flex-1 flex-col p-5">
              {article.date ? <p className="text-xs font-semibold text-earth">{article.date}</p> : null}
              <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-forest">
                {article.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{article.description}</p>
              <span className="mt-4 text-xs font-semibold text-forest">
                Lire l’article →
              </span>
            </div>
          </Link>
        ))}
      </Container>
    </>
  );
}
