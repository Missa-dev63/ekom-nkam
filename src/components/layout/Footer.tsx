import Link from "next/link";
import { getNavigation } from "@/lib/content";
import { getSiteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink, TextLink } from "@/components/ui/Button";

export function Footer() {
  const site = getSiteConfig();
  const { main, footer } = getNavigation();

  return (
    <footer className="bg-ink pb-24 text-cream lg:pb-0">
      <Container wide className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl uppercase tracking-[0.16em] text-cream">Ekom-Nkam</p>
          <p className="mt-4 max-w-sm font-display text-2xl font-light italic leading-snug text-cream/90">
            {site.tagline}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-cream/70">{site.address}</p>
          <div className="mt-7">
            <ButtonLink href="/contact" variant="secondary">
              Réserver une visite
            </ButtonLink>
          </div>
        </div>

        <div>
          <p className="label-caps text-moss">Parcours</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            {main.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.label === "Séjour" ? "/ou-dormir" : item.href}
                  className="transition hover:text-cream"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-moss">Explorer</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            <li>
              <Link href="/chutes-de-tarzan" className="transition hover:text-cream">
                Les chutes
              </Link>
            </li>
            <li>
              <Link href="/experiences" className="transition hover:text-cream">
                Expériences &amp; randonnées
              </Link>
            </li>
            <li>
              <Link href="/gastronomie" className="transition hover:text-cream">
                Koki &amp; vin de palme
              </Link>
            </li>
            <li>
              <Link href="/galerie" className="transition hover:text-cream">
                Galerie photos
              </Link>
            </li>
            <li>
              <Link href="/faq" className="transition hover:text-cream">
                FAQ
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="label-caps text-moss">Le village</p>
          <ul className="mt-4 space-y-2.5 text-sm text-cream/80">
            {footer.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <TextLink href={site.mintoulUrl} external light>
              Destination Cameroun — MINTOUL
            </TextLink>
          </div>
        </div>
      </Container>
      <div className="border-t border-cream/10">
        <Container wide className="flex flex-col justify-between gap-3 py-6 text-xs leading-relaxed text-cream/60 sm:flex-row sm:items-center">
          <p>
            Initiative citoyenne de valorisation d’Ekom-Nkam — hommage au Ministère du Tourisme et
            des Loisirs du Cameroun (MINTOUL).
          </p>
          <p>
            Récit officiel : Olivier Küntz Ebong ·{" "}
            <Link href="/credits-images" className="underline underline-offset-4 hover:text-cream">
              Crédits images
            </Link>
          </p>
        </Container>
      </div>
    </footer>
  );
}
