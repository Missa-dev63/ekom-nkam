"use client";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { getSiteConfig } from "@/lib/site";

export function MintoulHomage() {
  const site = getSiteConfig();

  return (
    <section className="bg-cream py-[clamp(4rem,9vw,7.5rem)] text-forest">
      <Container className="mx-auto max-w-4xl">
        <Reveal
          variant="scale"
          className="rounded-[4px] border border-forest/15 bg-sand/70 px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <p className="label-caps text-terracotta">Destination Cameroun</p>
          <TextReveal
            as="h2"
            text="Un projet au service de la Destination Cameroun"
            className="display-section mt-4 text-forest"
            delay={0.08}
          />
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Ekom-Nkam est une richesse naturelle, culturelle et historique du Cameroun. Ce projet
            s’inscrit dans la dynamique nationale de valorisation des sites touristiques locaux et
            de promotion de la Destination Cameroun.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Il rend hommage au Ministère du Tourisme et des Loisirs (MINTOUL), institution qui œuvre
            pour le développement du tourisme, la valorisation des territoires et la promotion du
            Cameroun comme destination d’exception.
          </p>
          <div className="mt-8">
            <Magnetic>
              <ButtonLink href={site.mintoulUrl} external variant="outline">
                Découvrir la Destination Cameroun
              </ButtonLink>
            </Magnetic>
          </div>
          <p className="mt-6 text-xs tracking-wide text-muted-soft sm:text-sm">
            Projet citoyen de promotion touristique — hommage au Ministère du Tourisme et des
            Loisirs du Cameroun.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
