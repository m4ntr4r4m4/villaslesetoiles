import Image from "next/image";
import Link from "next/link";

import { FactGlyph } from "@/components/Icons";
import type { FactIcon } from "@/content/properties";
import type { Photo } from "@/lib/photos";

type Props = {
  href: string;
  photo: Photo;
  overline: string;
  title: string;
  text?: string;
  facts?: { icon: FactIcon; label: string }[];
  /** A second row under `facts`, e.g. pool, hammam, gym. */
  features?: { icon: FactIcon; label: string }[];
  sizes?: string;
  /** Larger title, for the estate and single villas on the home page. */
  large?: boolean;
  /** Image beside the text from lg up, for a property shown on its own. */
  horizontal?: boolean;
};

export function PropertyCard({
  href,
  photo,
  overline,
  title,
  text,
  facts = [],
  features = [],
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
  large = false,
  horizontal = false,
}: Props) {
  return (
    <article
      className={`group relative ${
        horizontal ? "lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14" : ""
      }`}
    >
      <div className="overflow-hidden bg-bone-deep">
        <Image
          src={photo.src}
          alt=""
          width={photo.width}
          height={photo.height}
          placeholder="blur"
          blurDataURL={photo.blur}
          sizes={sizes}
          quality={60}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.05]"
        />
      </div>
      <div className={`mt-5 ${horizontal ? "lg:mt-0" : ""}`}>
      <p className="text-[0.7rem] tracking-[0.2em] uppercase text-muted">{overline}</p>
      <h3
        className={`display mt-1.5 transition-colors group-hover:text-brass-deep ${
          large ? "text-[clamp(1.8rem,3.4vw,2.5rem)]" : "text-[1.7rem]"
        }`}
      >
        {/* The whole card is the link target; the title carries the name. */}
        <Link href={href} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h3>
      {text && (
        <p className="mt-3 max-w-md text-[0.9375rem] leading-[1.75] text-ink-soft">{text}</p>
      )}
      {features.length > 0 ? (
        // Capacity and features together: a two-column grid keeps up to six
        // facts aligned from card to card instead of wrapping unevenly.
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1 lg:grid-cols-2">
          {[...facts, ...features].map((f) => (
            <li key={f.label} className="flex items-center gap-2 text-[0.8125rem] text-muted">
              <span className="shrink-0 text-brass">
                <FactGlyph name={f.icon} />
              </span>
              {f.label}
            </li>
          ))}
        </ul>
      ) : (
        facts.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5">
            {facts.map((f) => (
              <li key={f.label} className="flex items-center gap-2 text-[0.8125rem] text-muted">
                <span className="text-brass">
                  <FactGlyph name={f.icon} />
                </span>
                {f.label}
              </li>
            ))}
          </ul>
        )
      )}
      </div>
    </article>
  );
}
