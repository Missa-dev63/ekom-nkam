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
      className="bg-gradient-to-b from-[#dff2fc] to-[#cbe8f9] py-[clamp(4rem,9vw,7.5rem)] text-ink"
    >
      <Container wide className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionLabel>Conciergerie locale</SectionLabel>
          <h2 className="display-section text-ink">Contact et réservation</h2>
          <p className="text-muted">
            Indiquez date, groupe et expérience souhaitée. Réponse par e-mail ou WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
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
        <div className="rounded-2xl border border-forest/15 bg-white/90 p-6 shadow-sm sm:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
