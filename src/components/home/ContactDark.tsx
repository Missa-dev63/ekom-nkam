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
    <section
      id="reserver"
      className="border-t border-ink/10 bg-[#dce9f2] py-[clamp(4rem,9vw,7.5rem)] text-ink"
    >
      <Container wide className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionLabel>Conciergerie locale</SectionLabel>
          <h2 className="display-section text-ink">Contact et réservation</h2>
          <p className="text-muted">
            Indiquez date, groupe et expérience souhaitée. Réponse par e-mail ou WhatsApp.
          </p>
          <div className="flex flex-wrap gap-6">
            <TextLink href={whatsappLink()} external>
              Écrire sur WhatsApp
            </TextLink>
            <TextLink href={`tel:${site.phone}`}>
              Appeler
            </TextLink>
          </div>
          <p className="text-sm text-muted">{site.address}</p>
          <GoogleMapEmbed src={site.mapsEmbedUrl} mapsLink={site.mapsLink} />
        </div>
        <div className="lg:col-span-7 lg:border-l lg:border-ink/12 lg:pl-12">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
