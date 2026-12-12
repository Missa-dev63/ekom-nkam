import Image from "next/image";
import { OriginLegend } from "@/components/decouvrir/OriginLegend";
import { PageHero } from "@/components/shared/PageHero";
import { MarkdownBody } from "@/components/shared/MarkdownBody";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { getDecouvrirDoc } from "@/lib/content";
import { getSiteConfig } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

const doc = getDecouvrirDoc("histoire");

export const metadata = createMetadata({
  title: "Histoire et origines d’Ekom-Nkam — Genèse Sawa & passé glorieux",
  description: doc.description,
  path: "/decouvrir/histoire",
});

const milestones = [
  { date: "1080", label: "Migrations Sawa depuis le Haut-Nil" },
  { date: "1150", label: "Fondation autour du Nkam par les Mbo Njeukeu" },
  { date: "1472", label: "Rio dos Camarões — estuaire du Wouri" },
  { date: "12–14 juil. 1884", label: "Pacte Germano-Duala (Dr Nachtigal, Kings Akwa & Bell)" },
  { date: "1918", label: "Destruction du pont allemand sur le Nkam" },
  { date: "Années 1980", label: "Tournage de Greystoke (Tarzan) aux chutes" },
];

const archivePhotos = [
  {
    src: "/images/histoire/nachtigal-duala.jpg",
    caption: "Mémoire de la période allemande au Kamerun (1884–1918)",
  },
  {
    src: "/images/chutes/melong/melong-03.jpg",
    caption: "« Eti mi EKOM ngô ! » — Les chutes découvertes par le chasseur Mbo Njeukeu",
  },
  {
    src: "/images/culture/sawa/danseuses-trad-2.jpg",
    caption: "Fierté culturelle et mémoire vivante du peuple Sawa",
  },
];

export default function HistoirePage() {
  const site = getSiteConfig();

  return (
    <>
      <PageHero
        title="Histoire et origines"
        description="De la genèse millénaire Sawa (1080) et de la légende du chasseur Mbo Njeukeu jusqu’au pont allemand de 1918 — récit officiel d’Olivier Küntz Ebong."
        image="/images/nature/forest-fog-ekom.jpg"
        tone="forest"
      />

      {/* Repères chronologiques */}
      <section className="border-b border-ink/12 bg-sand py-8">
        <Container wide>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {milestones.map((m) => (
              <div key={m.date} className="border-l border-terracotta/60 pl-3.5">
                <dt className="font-mono text-xs font-semibold text-terracotta">{m.date}</dt>
                <dd className="mt-1 text-xs leading-snug text-forest">{m.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <OriginLegend />

      {/* Récit historique complet + archives visuelles */}
      <section className="bg-cream py-16 sm:py-24">
        <Container wide className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label-caps mb-4 text-earth">
              Récit transmis par Olivier Küntz Ebong · Historien du village
            </p>
            <MarkdownBody content={doc.content} />
            <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-ink/12 pt-8">
              <ButtonLink href="/contact">Réserver une visite guidée</ButtonLink>
              <TextLink href="/decouvrir/peuples-et-culture">Peuples &amp; culture Sawa</TextLink>
              <TextLink href="/decouvrir">Carte d’identité complète</TextLink>
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-5">
            {archivePhotos.map((photo) => (
              <figure key={photo.src} className="border-t border-ink/15 pt-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs tracking-wide text-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </aside>
        </Container>
      </section>

      {/* Carte du Cameroun interactive */}
      <section className="border-t border-ink/12 bg-sand py-16 sm:py-20">
        <Container wide>
          <p className="label-caps text-earth">Situer Ekom-Nkam au Cameroun</p>
          <h2 className="display-section mt-2 max-w-2xl text-forest">
            Aux confins du Littoral et de l’Ouest
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Naviguez librement sur la carte interactive : passez de la vue globale du Cameroun au
            département du Moungo jusqu’aux chutes d’Ekom-Nkam (canton Mbara, Baré-Bakem).
          </p>
          <div className="mt-8">
            <GoogleMapEmbed mapsLink={site.mapsLink} defaultView="cameroon" />
          </div>
        </Container>
      </section>
    </>
  );
}
