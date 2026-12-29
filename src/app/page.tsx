import { HeroCinematic } from "@/components/home/HeroCinematic";
import { QuickAccessStrip } from "@/components/home/QuickAccessStrip";
import { Season2027Highlight } from "@/components/home/Season2027Highlight";
import { HistoryOriginsSection } from "@/components/home/HistoryOriginsSection";
import { HorizontalShowcase } from "@/components/home/HorizontalShowcase";
import { CultureMagazine } from "@/components/home/CultureMagazine";
import { GastroMagazine } from "@/components/home/GastroMagazine";
import { ExperiencesEditorial } from "@/components/home/ExperiencesEditorial";
import { StaysEditorial } from "@/components/home/StaysEditorial";
import { FutureVillage } from "@/components/home/FutureVillage";
import { TestimonialsSlider } from "@/components/home/TestimonialsSlider";
import { ContactDark } from "@/components/home/ContactDark";
import { PartnersTrustStrip } from "@/components/home/PartnersTrustStrip";
import { JsonLd } from "@/components/seo/JsonLd";
import { getHomeContent } from "@/lib/content";
import { getSiteConfig, getSiteUrl } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Ekom-Nkam : les chutes de Tarzan, l’âme du Moungo",
  description:
    "Tourisme Ekom-Nkam Cameroun, histoire, culture, danses, koki, restaurants, lieux à voir, chutes de Tarzan, excursions depuis Douala et Nkongsamba.",
  path: "/",
});

export default function HomePage() {
  const home = getHomeContent();
  const site = getSiteConfig();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: site.name,
          description: site.description,
          url: getSiteUrl(),
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ekom-Nkam",
            addressRegion: "Littoral",
            addressCountry: "CM",
          },
        }}
      />
      <HeroCinematic {...home.hero} />
      <QuickAccessStrip />
      <Season2027Highlight />
      <HistoryOriginsSection />
      <HorizontalShowcase />
      <CultureMagazine />
      <GastroMagazine />
      <ExperiencesEditorial />
      <StaysEditorial />
      <FutureVillage />
      <TestimonialsSlider items={home.testimonials} />
      <ContactDark />
      <PartnersTrustStrip />
    </>
  );
}
