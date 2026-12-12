import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { getSiteConfig } from "@/lib/site";

const items = [
  { n: "01", t: "Depuis Douala", d: "Environ 2 h 30–3 h selon la circulation, puis piste vers le site." },
  { n: "02", t: "Depuis Nkongsamba", d: "Base pratique ; dernière portion en piste (~9 km)." },
  { n: "03", t: "Meilleure période", d: "Pluies : débit spectaculaire. Sèche : accès et photos souvent plus aisés." },
  { n: "04", t: "Équipement", d: "Chaussures fermées, eau, protection pluie, crème anti-moustiques." },
  { n: "05", t: "Sécurité", d: "Escaliers et sentiers glissants — guide local recommandé." },
  { n: "06", t: "Guides", d: "Comités et guides locaux autour du site — tarifs à confirmer sur place." },
];

export function PracticalEditorial() {
  const site = getSiteConfig();

  return (
    <section className="bg-cream py-[clamp(4rem,9vw,7.5rem)]">
      <Container wide className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <SectionLabel>Carnet de route</SectionLabel>
            <h2 className="display-section text-forest">Informations pratiques</h2>
            <p className="mt-4 text-muted">
              Accès, saison, équipement et sécurité pour organiser votre visite.
            </p>
            <div className="mt-6">
              <TextLink href="/informations-pratiques">Guide complet</TextLink>
            </div>
            <div className="mt-8">
              <GoogleMapEmbed src={site.mapsEmbedUrl} mapsLink={site.mapsLink} />
            </div>
          </Reveal>
        </div>
        <div className="divide-y divide-forest/15 border-y border-forest/15 lg:col-span-7">
          {items.map((item, i) => (
            <Reveal
              key={item.n}
              delay={i * 0.06}
              variant="slide-left"
              className="grid grid-cols-12 gap-4 py-6"
            >
              <span className="label-caps col-span-2 text-earth">{item.n}</span>
              <div className="col-span-10">
                <h3 className="font-display text-xl text-forest">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
