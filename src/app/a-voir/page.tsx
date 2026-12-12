import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shared/PageHero";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/Button";
import { getLieux } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "À voir à Ekom-Nkam et dans le Moungo",
  description:
    "Lieux attractifs : chutes d’Ekom-Nkam, village, sentiers Baré-Bakem, Nkongsamba, monts Nlonako et Manengouba.",
  path: "/a-voir",
});

export default function AVoirPage() {
  const lieux = getLieux();

  return (
    <>
      <PageHero
        title="À voir"
        description="La destination dans sa globalité : chutes, village, sentiers et environs du Moungo."
        image="/images/chutes/gallery-panorama.jpg"
      />
      <Container wide className="divide-y divide-forest/15 py-16">
        {lieux.map((lieu, i) => (
          <Link
            key={lieu.slug}
            href={lieu.href}
            className="group grid items-center gap-6 py-10 md:grid-cols-12"
          >
            <span className="label-caps text-earth md:col-span-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="relative aspect-[16/10] overflow-hidden md:col-span-4">
              <Image
                src={lieu.image}
                alt={lieu.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="md:col-span-6">
              <p className="label-caps text-muted">{lieu.zone}</p>
              <h2 className="mt-2 font-display text-3xl font-light text-forest">{lieu.title}</h2>
              <p className="mt-3 text-muted">{lieu.summary}</p>
            </div>
            <span className="hidden text-2xl text-forest transition group-hover:translate-x-1 md:col-span-1 md:block">
              →
            </span>
          </Link>
        ))}
      </Container>
      <Container className="pb-16">
        <TextLink href="/contact">Préparer mon excursion</TextLink>
      </Container>
    </>
  );
}
