import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getFaq } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Foire aux questions",
  description: "Réponses sur l’accès, la durée de visite, les guides et le séjour à Ekom-Nkam.",
  path: "/faq",
});

export default function FaqPage() {
  const faq = getFaq();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <PageHero
        title="Questions fréquentes"
        description="Les réponses essentielles pour préparer sereinement votre séjour à Ekom-Nkam."
        image="/images/chutes/melong/melong-08.jpg"
        tone="forest"
      />
      <Container wide className="py-16">
        <div className="max-w-4xl divide-y divide-ink/15 border-y border-ink/15">
          {faq.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-display text-2xl font-light text-forest">
                <span>{item.question}</span>
                <span className="text-lg text-earth transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-12">
          <TextLink href="/contact">Poser une autre question à la conciergerie</TextLink>
        </div>
      </Container>
    </>
  );
}
