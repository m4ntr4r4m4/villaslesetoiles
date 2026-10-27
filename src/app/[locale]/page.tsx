import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactCard } from "@/components/ContactCard";
import { Arrow } from "@/components/Icons";
import { PropertyCard } from "@/components/PropertyCard";
import { Triptych } from "@/components/Triptych";
import { t } from "@/content/dictionary";
import {
  DESTINATIONS,
  ESTATES,
  housesOf,
  photoKeyOf,
  propertiesOf,
  type Property,
} from "@/content/properties";
import { REVIEWS, formatStay } from "@/content/reviews";
import { LOCALES, type Locale } from "@/content/site";
import { factsOf } from "@/lib/facts";
import { photoAt } from "@/lib/photos";
import { isLocale, routes } from "@/lib/routes";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const d = t(locale);

  const featured = REVIEWS.filter((r) => r.lang === locale).slice(0, 2);
  const quotes = featured.length === 2 ? featured : REVIEWS.slice(0, 2);

  const card = (p: Property, large = false, sizes?: string, horizontal = false) => (
    <PropertyCard
      key={p.slug}
      href={routes.property(locale, p.slug)}
      photo={photoAt(photoKeyOf(p), p.hero)!}
      overline={p.locality[locale]}
      title={p.title}
      text={p.tagline[locale]}
      facts={factsOf(p, locale).slice(0, 3)}
      large={large}
      sizes={sizes}
      horizontal={horizontal}
    />
  );

  return (
    <>
      {/* ---- Hero: one photograph per destination ---------------------- */}
      <Triptych
        panels={DESTINATIONS.map((dest) => ({
          heroKey: dest.heroKey,
          href: `#${dest.key}`,
          title: dest.name[locale],
          subtitle: dest.country[locale],
          cta: d.hero.explore,
        }))}
      >
        <p className="overline text-white/85">{d.hero.overline}</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5.25rem)] text-white">
          {d.hero.title}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-white/80">
          {d.hero.subtitle}
        </p>
      </Triptych>

      {/* ---- Intro --------------------------------------------------- */}
      <section className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8 sm:py-28">
        <div className="rise grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <p className="overline pt-2">{d.home.introOverline}</p>
          <div>
            <h2 className="display max-w-2xl text-[clamp(1.9rem,4.4vw,3rem)]">
              {d.home.introTitle}
            </h2>
            <p className="mt-7 max-w-xl text-[0.9375rem] leading-[1.85] text-ink-soft">
              {d.home.introBody}
            </p>
          </div>
        </div>
      </section>

      {/* ---- Destinations ------------------------------------------- */}
      {DESTINATIONS.map((dest, i) => {
        const estates = ESTATES.filter((e) => e.destination === dest.key);
        const singles = propertiesOf(dest.key).filter((p) => !p.estate);
        const adjoining = singles.length > 1 && singles.every((p) => p.adjoining);

        return (
          <section
            key={dest.key}
            id={dest.key}
            tabIndex={-1}
            className="mx-auto max-w-[80rem] scroll-mt-24 px-5 pb-20 outline-none sm:px-8 sm:pb-28"
          >
            <header className="flex flex-col gap-2 border-t border-line pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div>
                <p className="overline">
                  <span className="text-brass-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mx-3 text-line">—</span>
                  {dest.country[locale]}
                </p>
                <h2 className="display mt-3 text-[clamp(2.4rem,5.5vw,4rem)]">
                  {dest.name[locale]}
                </h2>
              </div>
              <p className="max-w-sm text-[0.9375rem] leading-[1.7] text-ink-soft sm:text-right">
                {dest.line[locale]}
              </p>
            </header>

            {/* An estate: its own block, with its houses listed beneath. */}
            {estates.map((e) => {
              const photo = photoAt(e.photoKey, e.hero)!;
              const houses = housesOf(e.slug);
              return (
                <div key={e.slug} className="rise mt-12 sm:mt-16">
                  <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
                    <Link
                      href={routes.property(locale, e.slug)}
                      tabIndex={-1}
                      aria-hidden
                      className="group block overflow-hidden bg-bone-deep"
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        width={photo.width}
                        height={photo.height}
                        placeholder="blur"
                        blurDataURL={photo.blur}
                        sizes="(min-width: 1024px) 52vw, 92vw"
                        quality={60}
                        className="aspect-[16/10] w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </Link>
                    <div>
                      <p className="text-[0.7rem] tracking-[0.2em] uppercase text-muted">
                        {e.kind[locale]} · {d.home.estateHouses}
                      </p>
                      <h3 className="display mt-3 text-[clamp(2rem,4vw,3rem)]">
                        <Link
                          href={routes.property(locale, e.slug)}
                          className="transition-colors hover:text-brass-deep"
                        >
                          {e.title}
                        </Link>
                      </h3>
                      <p className="mt-4 max-w-md text-[0.9375rem] leading-[1.8] text-ink-soft">
                        {e.tagline[locale]} {e.intro[2][locale]}
                      </p>
                      <Link
                        href={routes.property(locale, e.slug)}
                        className="group mt-7 inline-flex items-center gap-4 border-b border-line pb-2 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
                      >
                        {d.estate.seeEstate}
                        <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
                      </Link>
                    </div>
                  </div>
                  <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-8">
                    {houses.map((h) => card(h, false, "(min-width: 640px) 30vw, 92vw"))}
                  </div>
                </div>
              );
            })}

            {adjoining && (
              <p className="mt-10 flex max-w-2xl items-start gap-3 text-[0.9375rem] leading-[1.7] text-ink-soft">
                <span className="mt-0.5 text-brass">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden>
                    <path d="M3 21V10l6-4 6 4v11M15 21V10l6 4v7M3 21h18" />
                  </svg>
                </span>
                {d.home.adjoiningNote}
              </p>
            )}

            {/* Independent properties: Villa Inaïa, the chalet, the Bali pair. */}
            {singles.length > 0 && (
              <div
                className={[
                  "rise grid gap-12",
                  estates.length ? "mt-16 border-t border-line/60 pt-12 sm:mt-20" : adjoining ? "mt-8" : "mt-12 sm:mt-16",
                  singles.length > 1 ? "md:grid-cols-2 md:gap-8 lg:gap-12" : "",
                ].join(" ")}
              >
                {singles.map((p) =>
                  singles.length === 1
                    ? card(p, true, "(min-width: 1024px) 52vw, 92vw", true)
                    : card(p, true, "(min-width: 768px) 46vw, 92vw"),
                )}
              </div>
            )}
          </section>
        );
      })}

      {/* ---- Reviews ------------------------------------------------- */}
      <section className="mx-auto max-w-[80rem] px-5 pb-24 pt-4 sm:px-8 sm:pb-32">
        <div className="rise border-t border-line pt-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h2 className="overline">{d.home.reviewsOverline}</h2>
            <p className="display text-2xl text-muted sm:text-3xl">{d.home.reviewsTitle}</p>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-16">
            {quotes.map((r) => (
              <figure key={r.id}>
                <blockquote lang={r.lang}>
                  <p className="display text-[clamp(1.3rem,2.5vw,1.75rem)] leading-[1.45] text-ink-soft">
                    “{r.body[0]}”
                  </p>
                </blockquote>
                <figcaption className="mt-6 text-[0.75rem] tracking-[0.16em] uppercase text-muted">
                  {r.author}
                  <span className="mx-2.5 text-line">·</span>
                  {formatStay(r.stayed, locale)}
                </figcaption>
              </figure>
            ))}
          </div>

          <Link
            href={routes.reviews(locale)}
            className="group mt-14 inline-flex items-center gap-4 border-b border-line pb-2 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
          >
            {d.home.reviewsCta}
            <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </section>

      {/* ---- Contacts, one per destination ------------------------------ */}
      <section className="bg-bone-deep">
        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8 sm:py-28">
          <div className="rise grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <p className="overline pt-2">{d.home.contactOverline}</p>
            <div>
              <h2 className="display max-w-xl text-[clamp(1.9rem,4.4vw,3rem)]">
                {d.home.contactTitle}
              </h2>
              <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.85] text-ink-soft">
                {d.home.contactBody}
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-12 border-t border-line pt-12 md:grid-cols-3 md:gap-8">
            {DESTINATIONS.map((dest) => (
              <ContactCard
                key={dest.key}
                locale={locale}
                destination={dest.key}
                covers={[
                  ...ESTATES.filter((e) => e.destination === dest.key).map((e) => e.title),
                  ...propertiesOf(dest.key)
                    .filter((p) => !p.estate)
                    .map((p) => p.title),
                ]}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
