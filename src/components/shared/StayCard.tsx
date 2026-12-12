import Image from "next/image";
import type { Stay } from "@/types";
import { TextLink } from "@/components/ui/Button";
import { whatsappLink } from "@/lib/whatsapp";

export function StayCard({ stay }: { stay: Stay }) {
  const contactHref = stay.whatsapp
    ? `https://wa.me/${stay.whatsapp.replace(/\D/g, "")}`
    : whatsappLink(`Bonjour, je souhaite des informations sur ${stay.name}.`);

  return (
    <article className="group flex flex-col border-t border-ink/15 pt-6">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand">
        <Image
          src={stay.image}
          alt={stay.name}
          fill
          className="object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="label-caps text-earth">{stay.zone}</p>
          <span className="text-xs font-medium text-forest">{stay.priceFrom}</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-light text-forest sm:text-3xl">
          {stay.name}
        </h3>
        <p className="mt-2 text-sm text-muted">{stay.distanceNote}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{stay.description}</p>
        <p className="mt-4 border-t border-ink/10 pt-3 text-xs tracking-wide text-muted-soft">
          {stay.services.join(" · ")}
        </p>
        <div className="mt-5">
          <TextLink href={contactHref} external>
            Demander une disponibilité
          </TextLink>
        </div>
      </div>
    </article>
  );
}
