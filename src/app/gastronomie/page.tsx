import Image from "next/image";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Gastronomie — De la graine au koki & vin de palme d’Ekom-Nkam",
  description:
    "Parcours culinaire du Moungo : de la récolte du grain jusqu’à la préparation du koki, cueillette et dégustation du vin de palme, huile rouge artisanale et 14 ingrédients millénaires.",
  path: "/gastronomie",
});

const kokiSteps = [
  {
    num: "01",
    title: "Récolte & tri de la cornille",
    text: "Tout commence avec les graines de cornille (niébé) récoltées sur les terres fertiles du Moungo, trempées puis dépelliculées patiemment à l’eau claire.",
    image: "/images/gastronomie/koki-graines.jpg",
  },
  {
    num: "02",
    title: "Huile rouge au pressoir traditionnel",
    text: "Les noix de palme sont pressées de manière artisanale pour obtenir une huile rouge parfumée, signature gustative et nutritionnelle du terroir Sawa.",
    image: "/images/gastronomie/huile-palme-tayap.jpg",
  },
  {
    num: "03",
    title: "Battage & pliage en feuilles de bananier",
    text: "La pâte de cornille est battue à la main jusqu’à devenir aérienne, mariée à l’huile rouge tiède, puis soigneusement nouée dans des feuilles de bananier.",
    image: "/images/gastronomie/koki-hd-2.jpg",
  },
  {
    num: "04",
    title: "Cuisson au feu de bois & dégustation",
    text: "Cuit lentement à l’étouffée, le koki se déguste chaud, accompagné de plantains mûrs ou de tubercules du village, dans la chaleur de l’accueil local.",
    image: "/images/gastronomie/koki-hd-1.jpg",
  },
];

const palmWineSteps = [
  {
    num: "01",
    title: "Départ à l’aube vers la palmeraie",
    text: "Aux premières lueurs du jour, accompagnez un récolteur expérimenté sur les sentiers forestiers d’Ekom-Nkam jusqu’aux palmiers sélectionnés.",
    image: "/images/gastronomie/vin-palme-cameroon.jpg",
  },
  {
    num: "02",
    title: "La collecte fraîche à la calebasse",
    text: "Observez les gestes ancestraux de la récolte du vin de palme, recueilli frais dans des calebasses au cœur de la verdure du Moungo.",
    image: "/images/gastronomie/vin-palme-frais.jpg",
  },
  {
    num: "03",
    title: "Dégustation conviviale à table",
    text: "De retour au village, partagez ce nectar naturel et légèrement pétillant autour d’une table du terroir — un symbole d’hospitalité et de fraternité Sawa.",
    image: "/images/gastronomie/vin-palme-degustation.jpg",
  },
];

const ingredients = [
  "Ekeul",
  "Essang-ya",
  "Nding",
  "Mbông",
  "Pepe",
  "Njangsang",
  "Essey",
  "Nguèleng",
  "Sissang",
  "Epipol",
  "Ewolo",
  "N’sey",
  "Poivre du Moungo",
  "Kang’wang",
  "Huile rouge artisanale",
  "Njunju Bottle",
];

export default function GastronomiePage() {
  return (
    <>
      <PageHero
        title="Table & Savoirs du Moungo"
        description="De la graine au koki, de la cueillette du vin de palme à la dégustation, et les ingrédients millénaires d’Ekom-Nkam."
        image="/images/gastronomie/koki-hd-1.jpg"
        tone="forest"
      />

      {/* Parcours 1 : De la graine au koki */}
      <section className="bg-cream py-16 sm:py-24">
        <Container wide>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label-caps text-earth">Parcours culinaire · Savoir-faire Mbo’o</p>
              <h2 className="display-section mt-3 text-forest">De la graine au koki</h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-muted">
                Bien plus qu’un plat, le koki est une mémoire vivante du Moungo. Nous proposons aux
                visiteurs de vivre chaque étape aux côtés des habitants, de la récolte du grain
                jusqu’au partage à table.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {kokiSteps.map((step) => (
              <article key={step.num} className="border-t border-ink/15 pt-6">
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 48vw"
                  />
                </div>
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-terracotta">{step.num}</span>
                  <div>
                    <h3 className="font-display text-2xl font-light text-forest">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-8">
            <ButtonLink href="/experiences/de-la-graine-au-koki">
              Réserver l’atelier « De la graine au koki »
            </ButtonLink>
            <TextLink href="/restaurants">Où manger autour d’Ekom-Nkam</TextLink>
          </div>
        </Container>
      </section>

      {/* Parcours 2 : Cueillette et dégustation du vin de palme */}
      <section className="bg-ink py-16 text-cream sm:py-24">
        <Container wide>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="label-caps text-moss">Rituel d’hospitalité Sawa</p>
              <h2 className="display-section mt-3 text-cream">
                De la cueillette du vin de palme à la dégustation
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-cream/75">
                Récolté à l’aube dans les palmeraies entourant le village, le vin de palme accompagne
                les retrouvailles et les tables d’Ekom-Nkam. Un parcours authentique en trois temps.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {palmWineSteps.map((step) => (
              <article key={step.num} className="border-t border-cream/20 pt-6">
                <div className="relative aspect-[4/3] overflow-hidden bg-forest/30">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 31vw"
                  />
                </div>
                <p className="mt-5 font-mono text-xs text-moss">Étape {step.num}</p>
                <h3 className="mt-2 font-display text-2xl font-light text-cream">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/75">{step.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <ButtonLink href="/experiences/vin-de-palme-et-terroir" variant="secondary">
              Réserver le parcours vin de palme
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Garde-manger & pharmacopée millénaire (texte officiel Olivier Küntz Ebong) */}
      <section className="bg-sand py-16 sm:py-24">
        <Container wide className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="label-caps text-earth">Longévité &amp; Pharmacopée Sawa</p>
            <h2 className="display-section mt-3 text-forest">
              Les ingrédients millénaires d’Ekom-Nkam
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Grâce à la biodiversité forestière et aquatique du Nkam, le village perpétue des
              épices, plantes et recettes rares — ainsi que les poissons du fleuve et le célèbre{" "}
              <em>Njunju Bottle</em> — qui font la richesse du « consommer camerounais ».
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/15 pt-6 sm:grid-cols-3 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {ingredients.map((item) => (
              <div key={item} className="border-b border-ink/10 pb-3 font-display text-lg text-forest">
                {item}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
