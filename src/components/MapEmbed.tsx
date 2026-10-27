import type { Location } from "@/content/properties";

/**
 * OpenStreetMap embed: no API key, no cookies, nothing to maintain. The
 * iframe is lazy so it costs nothing until scrolled into view.
 */
export function MapEmbed({
  location,
  title,
  openLabel,
}: {
  location: Location;
  title: string;
  openLabel: string;
}) {
  const { lat, lng, zoom } = location;
  // Bounding box roughly matching the zoom level in a 16:9 frame.
  const span = 360 / 2 ** zoom;
  const bbox = [lng - span, lat - span / 2, lng + span, lat + span / 2]
    .map((v) => v.toFixed(4))
    .join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  const link = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=${zoom}/${lat}/${lng}`;

  return (
    <div>
      <div className="aspect-[4/3] overflow-hidden border border-line bg-bone-deep sm:aspect-[16/9]">
        <iframe
          title={title}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full border-0 grayscale-[35%]"
        />
      </div>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-block text-[0.8125rem] text-muted underline underline-offset-4 transition-colors hover:text-brass-deep"
      >
        {openLabel}
      </a>
    </div>
  );
}
