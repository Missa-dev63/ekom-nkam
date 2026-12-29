import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TextLink } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { GoogleMapEmbed } from "@/components/maps/GoogleMapEmbed";
import { CopyPhoneButton } from "@/components/home/CopyPhoneButton";
import { getSiteConfig } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

export function ContactDark() {
  const site = getSiteConfig();

  return (
    <section
      id="reserver"
      className="bg-sand py-16 text-ink sm:py-24"
    >
      <Container wide className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-5">
          <SectionLabel>Conciergerie locale</SectionLabel>
          <h2 className="display-section text-ink">Contact et réservation</h2>
          <p className="text-muted">
            Indiquez date, groupe et expérience souhaitée. Réponse rapide par e-mail ou WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
            <TextLink href={whatsappLink()} external>
              Écrire sur WhatsApp
            </TextLink>
            <TextLink href={`tel:${site.phone}`}>
              Appeler
            </TextLink>
            <CopyPhoneButton phone={site.phone} />
          </div>
          <p className="text-sm text-muted">{site.address}</p>
          <div className="overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-xs">
            <GoogleMapEmbed src={site.mapsEmbedUrl} mapsLink={site.mapsLink} />
          </div>
        </div>
        <div className="rounded-3xl border border-ink/8 bg-white p-6 shadow-[0_12px_40px_rgba(24,34,44,0.06)] sm:p-8 lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
