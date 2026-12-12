import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Carte d’identité d’Ekom-Nkam — Genèse, histoire, fleuve & culture",
  description:
    "Carte d’identité officielle du village millénaire Sawa d’Ekom-Nkam (canton Mbara, Baré-Bakem, Moungo, Littoral) : genèse, passé glorieux, fleuve Nkam, culture et CODENKAM.",
  path: "/decouvrir",
});

const identityMeta = [
  { label: "Peuple", value: "Sawa · Ngo ni Essongo (Mbô)" },
  { label: "Canton", value: "Canton Mbara" },
  { label: "Arrondissement", value: "Baré-Bakem · Moungo" },
  { label: "Région", value: "Littoral (limitrophe Ouest par le Nkam)" },
];

const timeline = [
  {
    date: "~360 av. J.-C.",
    title: "Genèse tectonique des chutes",
    detail: "Fracture du socle volcanique façonnant le gouffre, la falaise stratifiée et les chutes jumelles du Nkam.",
  },
  {
    date: "1080",
    title: "Migrations Sawa",
    detail: "Déploiement des peuples Sawa venus du Haut-Nil vers le bassin côtier et fluvial camerounais.",
  },
  {
    date: "1150",
    title: "Fondation par les Mbo Njeukeu",
    detail: "Découverte des chutes par le chasseur s’exclamant « Eti mi EKOM ngô ! » et installation autour du Nkam.",
  },
  {
    date: "1472",
    title: "Rio dos Camarões",
    detail: "Les navigateurs portugais baptisent l’estuaire du Wouri « rivière des crevettes », origine du nom Cameroun.",
  },
  {
    date: "12–14 juil. 1884",
    title: "Pacte Germano-Duala",
    detail: "Dr Gustav Nachtigal et les rois King Akwa & King Bell. Route caravanière pavée et pont sur le Nkam.",
  },
  {
    date: "1918",
    title: "Destruction du pont allemand",
    detail: "À la fin de la Première Guerre mondiale, les anciens coupent le pont pour protéger l’intégrité du village.",
  },
  {
    date: "Années 1980",
    title: "Tournage de Greystoke (Tarzan)",
    detail: "Le film culte avec Christophe Lambert révèle la forêt et les chutes d’Ekom-Nkam au monde entier.",
  },
  {
    date: "Demain",
    title: "Village touristique futuriste",
    detail: "Sous l’impulsion du CODENKAM et des institutions : route, école, éclairage, eau potable et biodiversité protégée.",
  },
];

const chapters = [
  {
    num: "Volet I",
    href: "/decouvrir/histoire",
    title: "La genèse de la fondation",
    text: "Migrations Sawa depuis le Haut-Nil, légende du chasseur Mbo Njeukeu (« Eti mi EKOM ngô ») et naissance du village cosmopolite.",
    image: "/images/nature/forest-fog-ekom.jpg",
  },
  {
    num: "Volet II",
    href: "/decouvrir/histoire#le-passe-glorieux--la-destruction-du-pont-allemand-1918",
    title: "Le passé glorieux de ce peuple",
    text: "Route caravanière pavée, pont en béton détruit en 1918, patronymes hérités et emblème du Conseil régional du Littoral.",
    image: "/images/histoire/nachtigal-duala.jpg",
  },
  {
    num: "Volet III",
    href: "/decouvrir/nature",
    title: "Du fleuve Nkam & des chutes",
    text: "Né sur le plateau de l’Adamaoua, le haut Wouri sculpte falaises volcaniques, obélisques, orchidées, arcs-en-ciel et chutes d’Éham.",
    image: "/images/chutes/ekom-nkam-10.jpg",
  },
  {
    num: "Volet IV",
    href: "/decouvrir/peuples-et-culture",
    title: "L’homme ekomnkamois",
    text: "Clans Ndidjang, Ndümoué, Mboué et Mbomboke, hospitalité Sawa, danses patrimoniales, sanctuaire du Ngondo et pharmacopée.",
    image: "/images/culture/sawa/danseuses-trad-2.jpg",
  },
  {
    num: "Volet V",
    href: "/devenir-partenaire",
    title: "Village futuriste en devenir",
    text: "CODENKAM, diaspora et pouvoirs publics mobilisés : infrastructures, lutte anti-braconnage et rayonnement international.",
    image: "/images/lieux/mont-manengouba-02.jpg",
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
  "Huile rouge au pressoir traditionnel",
  "Njunju Bottle",
];

export default function DecouvrirPage() {
  return (
    <>
      <PageHero
        title="Carte d’identité d’Ekom-Nkam"
        description="Cinq volets officiels pour découvrir la genèse, le passé glorieux, le fleuve Nkam, l’homme ekomnkamois et les ambitions futuristes du village."
        image="/images/nature/forest-fog-ekom.jpg"
        tone="forest"
      />

      {/* Bandeau d'identité administrative & culturelle */}
      <section className="border-b border-forest/15 bg-sand py-8">
        <Container wide>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {identityMeta.map((item) => (
              <div key={item.label} className="border-l-2 border-terracotta/70 pl-4">
                <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-earth">
                  {item.label}
                </dt>
                <dd className="mt-1 font-display text-lg text-forest">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Préface éditoriale de l'historien du village */}
      <section className="bg-cream py-16 sm:py-20">
        <Container wide className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="label-caps text-terracotta">Mot de bienvenue · Voix du village</p>
            <h2 className="display-section mt-3 text-forest">
              « Ekom-Nkam, don des chutes d’Ekom »
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Bienvenue aux sites éco-touristiques d’Ekom-Nkam. Cette carte d’identité rassemble la
              mémoire orale transmise autour du feu de génération en génération, les repères
              historiques du canton Mbara et la vision d’un village fier de son patrimoine Sawa,
              ouvert sur le monde.
            </p>
            <div className="mt-6 border-l-2 border-forest/30 pl-5">
              <p className="font-display text-lg italic text-forest">
                « Nous vous invitons à venir constater de visu ce que les mots ne font qu’esquisser,
                au cœur de notre cher et beau village chargé d’histoire. »
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-earth">
                Olivier Küntz Ebong — Historien, Chargé de la cellule de communication du village
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/images/hebergements/lodge-foret-1.jpg"
                alt="Lodge forestier et accueil nature autour d’Ekom-Nkam"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Les 5 volets officiels */}
      <section className="bg-sand py-16 sm:py-24">
        <Container wide>
          <p className="label-caps text-earth">Les cinq volets du récit</p>
          <h2 className="display-section mt-3 max-w-3xl text-forest">
            Explorer l’âme d’Ekom-Nkam
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((card) => (
              <Link
                key={card.num}
                href={card.href}
                className="group flex flex-col border-t border-ink/15 pt-6"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col pt-5">
                  <span className="label-caps text-earth">{card.num}</span>
                  <h3 className="mt-2 font-display text-2xl font-light text-forest">{card.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{card.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-ink transition group-hover:translate-x-1 group-hover:text-terracotta">
                    Lire le volet →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Frise chronologique historique */}
      <section className="relative overflow-hidden bg-[#08110c] py-16 text-cream sm:py-24 bg-grain">
        <Container wide className="relative z-10">
          <p className="label-caps text-moss">Repères &amp; mémoire orale</p>
          <h2 className="display-section mt-3 max-w-3xl text-cream">
            De 360 av. J.-C. au village de demain
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((step) => (
              <div
                key={step.date}
                className="rounded-[4px] border border-cream/15 bg-cream/[0.04] p-6 transition hover:border-moss/45 hover:bg-cream/[0.07]"
              >
                <p className="font-mono text-sm font-semibold text-terracotta">{step.date}</p>
                <h3 className="mt-2 font-display text-xl text-cream">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/75">{step.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Garde-manger & pharmacopée millénaire */}
      <section className="bg-cream py-16 sm:py-20">
        <Container wide>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="label-caps text-earth">Longévité &amp; Savoirs Sawa</p>
              <h2 className="display-section mt-3 text-forest">
                Garde-manger &amp; pharmacopée millénaire
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Grâce à une biodiversité forestière et aquatique préservée, le terroir d’Ekom-Nkam
                perpétue des ingrédients rares, une huile de palme au pressoir traditionnel et une
                pharmacopée ancestrale qui font la renommée du « consommer camerounais ».
              </p>
              <div className="mt-6 flex flex-wrap gap-5">
                <TextLink href="/gastronomie">Découvrir la gastronomie</TextLink>
                <TextLink href="/decouvrir/nature">Explorer la biodiversité</TextLink>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-ink/15 pt-6 sm:grid-cols-3 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              {ingredients.map((item) => (
                <div
                  key={item}
                  className="border-b border-ink/10 pb-3 font-display text-lg text-forest"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-forest/15 bg-sand py-14">
        <Container wide className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="label-caps text-earth">Visite sur place</p>
            <p className="mt-2 font-display text-2xl text-forest">
              Prêt à découvrir Ekom-Nkam avec un guide local ?
            </p>
          </div>
          <ButtonLink href="/contact">Réserver une visite</ButtonLink>
        </Container>
      </section>
    </>
  );
}
