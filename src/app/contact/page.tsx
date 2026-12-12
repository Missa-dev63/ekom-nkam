import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteConfig, getSiteUrl } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact / Réserver une visite",
  description:
    "Demande de visite Ekom-Nkam : formulaire, WhatsApp, excursion Douala ou Nkongsamba.",
  path: "/contact",
});

export default function ContactPage() {
  const site = getSiteConfig();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: getSiteUrl(),
          telephone: site.phone,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: site.address,
            addressCountry: "CM",
          },
        }}
      />
      <PageHero
        title="Contact & Conciergerie"
        description="Organisez votre visite à Ekom-Nkam : chutes de Tarzan, atelier koki, cueillette du vin de palme ou randonnée guidée."
        image="/images/chutes/melong/melong-03.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <h2 className="font-display text-3xl font-light text-forest">Coordonnées &amp; accès</h2>
          <p className="text-sm leading-relaxed text-muted">{site.address}</p>
          <div className="flex flex-wrap gap-6">
            <TextLink href={whatsappLink()} external>
              WhatsApp
            </TextLink>
            <TextLink href={`tel:${site.phone}`}>Appeler</TextLink>
          </div>
          <GoogleMapEmbed src={site.mapsEmbedUrl} mapsLink={site.mapsLink} />
        </div>
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </>
  );
}
