import { PageHero } from "@/components/shared/PageHero";
import { StayCard } from "@/components/shared/StayCard";
import { Container } from "@/components/ui/Container";
import { getStays } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Où dormir",
  description:
    "Hébergements à Nkongsamba, Melong et Mbouroukou pour visiter les chutes d’Ekom-Nkam.",
  path: "/ou-dormir",
});

export default function OuDormirPage() {
  const stays = getStays();

  return (
    <>
      <PageHero
        title="Escales & Hébergements"
        description="Maisons nature, boukarous et hôtels autour d’Ekom-Nkam — à Mbouroukou, Melong et Nkongsamba."
        image="/images/hebergements/lodge-foret-1.jpg"
        tone="forest"
      />
      <Container wide className="grid gap-12 py-16 md:grid-cols-2">
        {stays.map((stay) => (
          <StayCard key={stay.slug} stay={stay} />
        ))}
      </Container>
    </>
  );
}
