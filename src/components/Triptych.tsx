import { HEROES, type HeroSource } from "@/content/heroes.generated";
import { Arrow } from "@/components/Icons";

const srcset = (list: HeroSource[]) =>
  list.map((s) => `${s.src} ${s.w}w`).join(", ");

const WIDER = "(min-width: 768px)";

export type Panel = {
  heroKey: string;
  href: string;
  title: string;
  subtitle: string;
  cta: string;
};

/**
 * Home hero: one photograph per destination, side by side from tablets up and
 * stacked on phones. The crops flip compared with <Hero>: a third-of-the-screen
 * panel on a wide display is portrait-shaped, while a stacked panel on a phone
 * is landscape-shaped, so each breakpoint gets the crop that fills it.
 */
export function Triptych({
  panels,
  children,
}: {
  panels: Panel[];
  children: React.ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col bg-night md:min-h-[92svh] md:flex-row">
      {panels.map((p) => {
        const h = HEROES[p.heroKey];
        return (
          <a
            key={p.href}
            href={p.href}
            className="group relative flex min-h-[30svh] flex-1 items-end overflow-hidden md:min-h-0"
          >
            <picture>
              <source
                media={WIDER}
                type="image/avif"
                srcSet={srcset(h.portrait.avif)}
                sizes="34vw"
              />
              <source
                media={WIDER}
                type="image/webp"
                srcSet={srcset(h.portrait.webp)}
                sizes="34vw"
              />
              <source type="image/avif" srcSet={srcset(h.landscape.avif)} sizes="100vw" />
              <source type="image/webp" srcSet={srcset(h.landscape.webp)} sizes="100vw" />
              <img
                src={h.landscape.webp[0].src}
                alt=""
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                style={{
                  backgroundImage: `url(${h.blur})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </picture>
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-gradient-to-t from-night/75 via-night/10 to-night/20 transition-colors duration-700 group-hover:from-night/65"
            />
            <span className="block w-full px-5 pb-6 sm:px-8 md:pb-12">
              <span className="block text-[0.65rem] tracking-[0.22em] uppercase text-white/70">
                {p.subtitle}
              </span>
              <span className="display mt-1.5 block text-[clamp(1.9rem,3.6vw,3rem)] text-white">
                {p.title}
              </span>
              <span className="mt-3 inline-flex items-center gap-3 border-b border-white/35 pb-1 text-[0.7rem] tracking-[0.18em] uppercase text-white/90 transition-colors group-hover:border-white">
                {p.cta}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </span>
          </a>
        );
      })}

      {/* On phones the title is a band above the stack; from tablets up it
          floats over the panels without intercepting their links. */}
      <div className="order-first px-5 pb-8 pt-24 text-center md:pointer-events-none md:absolute md:inset-x-0 md:top-0 md:order-none triptych-scrim md:pb-24 md:pt-32 md:[text-shadow:0_1px_18px_rgba(0,0,0,0.45)]">
        {children}
      </div>
    </section>
  );
}
