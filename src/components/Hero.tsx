import { HEROES, type HeroSource } from "@/content/heroes.generated";

const srcset = (list: HeroSource[]) =>
  list.map((s) => `${s.src} ${s.w}w`).join(", ");

const PHONE = "(max-width: 767px)";
const WIDER = "(min-width: 768px)";

type Props = {
  photoKey: string;
  /** Tailwind min-height class for the section. */
  minHeight: string;
  children: React.ReactNode;
};

/**
 * The hero is the LCP element on every page. It is deliberately NOT next/image:
 * a landscape photo cover-cropped into a portrait phone viewport needs roughly
 * twice the viewport width to fill, which a single `sizes="100vw"` source cannot
 * express. Instead we art-direct a portrait crop for phones and a landscape crop
 * above 768px, and preload whichever one matches.
 */
export function Hero({ photoKey, minHeight, children }: Props) {
  const h = HEROES[photoKey];

  return (
    <>
      <link
        rel="preload"
        as="image"
        media={PHONE}
        type="image/avif"
        imageSrcSet={srcset(h.portrait.avif)}
        imageSizes="100vw"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        media={WIDER}
        type="image/avif"
        imageSrcSet={srcset(h.landscape.avif)}
        imageSizes="100vw"
        fetchPriority="high"
      />

      <section
        className={`relative isolate flex ${minHeight} items-end overflow-hidden bg-night`}
      >
        <picture>
          <source
            media={PHONE}
            type="image/avif"
            srcSet={srcset(h.portrait.avif)}
            sizes="100vw"
          />
          <source
            media={PHONE}
            type="image/webp"
            srcSet={srcset(h.portrait.webp)}
            sizes="100vw"
          />
          <source
            type="image/avif"
            srcSet={srcset(h.landscape.avif)}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={srcset(h.landscape.webp)}
            sizes="100vw"
          />
          <img
            src={h.landscape.webp[2].src}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            style={{
              backgroundImage: `url(${h.blur})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </picture>

        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-night/80 via-night/25 to-night/35"
        />

        <div className="mx-auto w-full max-w-[80rem] px-5 pb-14 pt-28 sm:px-8 sm:pb-20">
          {children}
        </div>
      </section>
    </>
  );
}
