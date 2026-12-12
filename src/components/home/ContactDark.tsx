import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { getSiteConfig } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactDark() {
  const site = getSiteConfig();

  return (
    <section id="reserver" className="bg-forest py-[clamp(4rem,9vw,7.5rem)] text-cream">
      <Container wide className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionLabel light>Conciergerie locale</SectionLabel>
          <h2 className="display-section">Contact et réservation</h2>
          <p className="text-cream/90">
            Indiquez date, groupe et expérience souhaitée. Réponse par e-mail ou WhatsApp.
          </p>
          <div className="flex flex-col gap-3">
            <TextLink href={whatsappLink()} external light>
              Écrire sur WhatsApp
            </TextLink>
            <TextLink href={`tel:${site.phone}`} light>
              Appeler
            </TextLink>
          </div>
          <p className="text-sm text-cream/85">{site.address}</p>
          <GoogleMapEmbed src={site.mapsEmbedUrl} mapsLink={site.mapsLink} />
        </div>
        <div className="lg:col-span-7">
          <ContactForm light />
        </div>
      </Container>
    </section>
  );
}
