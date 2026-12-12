"use client";

import { useState } from "react";
import { Compass, ExternalLink, Layers, MapPin } from "lucide-react";
import { cn } from "@/lib/cn";

type MapView = "cameroon" | "moungo" | "chutes";

const VIEWS: { id: MapView; label: string; zoom: number }[] = [
  { id: "cameroon", label: "Carte du Cameroun", zoom: 6 },
  { id: "moungo", label: "Région du Moungo", zoom: 10 },
  { id: "chutes", label: "Chutes d’Ekom-Nkam", zoom: 14 },
];

const LAT = 5.0728;
const LNG = 9.9697;

export function GoogleMapEmbed({
  mapsLink = "https://www.google.com/maps/search/?api=1&query=5.0728,9.9697",
  title = "Localisation d’Ekom-Nkam sur la carte du Cameroun",
  defaultView = "cameroon",
}: {
  src?: string;
  mapsLink?: string;
  title?: string;
  defaultView?: MapView;
}) {
  const [view, setView] = useState<MapView>(defaultView);
  const [satellite, setSatellite] = useState(false);

  const currentZoom = VIEWS.find((v) => v.id === view)?.zoom ?? 6;
  const mapType = satellite ? "&t=k" : "";
  const embedUrl = `https://maps.google.com/maps?q=${LAT},${LNG}&z=${currentZoom}&hl=fr${mapType}&output=embed`;

  return (
    <div className="border border-ink/15 bg-cream text-ink">
      {/* Barre de navigation de la carte */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Niveau de zoom de la carte">
          {VIEWS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={cn(
                "px-3 py-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] transition-colors",
                view === item.id
                  ? "bg-forest text-cream"
                  : "bg-sand/70 text-forest hover:bg-sand",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSatellite((s) => !s)}
          className={cn(
            "inline-flex items-center gap-1.5 border px-3 py-1.5 text-[0.6875rem] font-medium uppercase tracking-[0.14em] transition-colors",
            satellite
              ? "border-terracotta bg-terracotta text-white"
              : "border-ink/15 bg-cream text-forest hover:border-forest",
          )}
        >
          <Layers className="h-3.5 w-3.5" aria-hidden />
          {satellite ? "Plan" : "Satellite"}
        </button>
      </div>

      {/* Carte Google Maps navigable */}
      <div className="relative h-80 w-full overflow-hidden bg-sand sm:h-[420px]">
        <iframe
          key={embedUrl}
          title={title}
          src={embedUrl}
          className="block h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      {/* Pied de carte avec coordonnées & lien itinéraire */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 bg-sand/70 px-4 py-3 text-xs">
        <span className="inline-flex items-center gap-1.5 text-forest">
          <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden />
          Ekom-Nkam · Baré-Bakem, Littoral, Cameroun
        </span>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-1 font-mono text-[0.7rem] text-muted sm:inline-flex">
            <Compass className="h-3.5 w-3.5 text-earth" aria-hidden />
            05°04&apos;22&quot;N · 09°58&apos;11&quot;E
          </span>
          <a
            href={mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border-b border-forest/40 pb-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-forest transition hover:border-terracotta hover:text-terracotta"
          >
            Itinéraire Google Maps
            <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
