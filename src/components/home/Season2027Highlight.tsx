import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { SmoothImage } from "@/components/ui/SmoothImage";

export function Season2027Highlight() {
  return (
    <section className="bg-cream pt-12 sm:pt-16" aria-label="Lancement de la saison touristique 2027">
      <Container wide>
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-ink/8 bg-sand p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-white lg:col-span-5">
            <SmoothImage
              src="/images/culture/sawa/danse-ngondo-6.jpg"
              alt="Célébration culturelle lors du lancement de la saison touristique 2027 à Ekom-Nkam"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="lg:col-span-7">
            <SectionLabel>Événement · 9 et 10 décembre 2026</SectionLabel>
            <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-ink sm:text-4xl">
              Ekom-Nkam a lancé la saison touristique 2027
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Sous le thème <strong className="text-ink">« Au cœur de la nature, la rencontre des cultures »</strong>,
              le site des chutes a accueilli l’ouverture de la saison touristique 2027 des aires
              culturelles Sawa et Grassfields, sous l’égide du MINTOUL et de la commune de Baré :
              foire, gastronomie, exposition d’art et danses patrimoniales.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink href="/actualites/lancement-saison-touristique-2027">
                Lire le compte rendu
              </ButtonLink>
              <TextLink href="https://www.facebook.com/share/1EJ4bjMUuv/" external>
                Voir le reportage Facebook
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
