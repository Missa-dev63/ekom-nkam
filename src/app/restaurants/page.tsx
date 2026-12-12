import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { getRestaurants } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = createMetadata({
  title: "Où manger près d’Ekom-Nkam — Tables du Moungo",
  description:
    "Tables et adresses gourmandes autour des chutes d’Ekom-Nkam : Nkongsamba, Melong, Mbouroukou et ateliers koki au village.",
  path: "/restaurants",
});

export default function RestaurantsPage() {
  const list = getRestaurants();

  return (
    <>
      <PageHero
        title="Où manger"
        description="Tables locales, spécialités du Moungo et adresses choisies à Mbouroukou, Melong et Nkongsamba."
        image="/images/gastronomie/koki-hd-2.jpg"
        tone="forest"
      />
      <Container wide className="divide-y divide-ink/12 py-16">
        {list.map((resto, i) => (
          <article key={resto.slug} className="grid items-center gap-8 py-10 md:grid-cols-12">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand md:col-span-4">
              <Image
                src={resto.image}
                alt={resto.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="md:col-span-8">
              <p className="label-caps text-earth">
                {String(i + 1).padStart(2, "0")} · {resto.zone}
              </p>
              <h2 className="mt-2 font-display text-3xl font-light text-forest">{resto.name}</h2>
              <p className="mt-2 text-sm font-medium text-ink">{resto.specialty}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{resto.note}</p>
              <div className="mt-6">
                <ButtonLink
                  href={
                    resto.phone
                      ? `tel:${resto.phone}`
                      : whatsappLink(`Bonjour, table / infos pour ${resto.name}`)
                  }
                  external
                >
                  Contacter
                </ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </Container>
      <Container wide className="flex flex-wrap gap-8 pb-20">
        <TextLink href="/gastronomie">Parcours koki &amp; vin de palme</TextLink>
        <TextLink href="/devenir-partenaire">Proposer mon établissement</TextLink>
      </Container>
    </>
  );
}
