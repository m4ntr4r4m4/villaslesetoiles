import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ContactCard } from "@/components/ContactCard";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Arrow, FactGlyph } from "@/components/Icons";
import { MapEmbed } from "@/components/MapEmbed";
import { PropertyCard } from "@/components/PropertyCard";
import { t } from "@/content/dictionary";
import {
  ESTATES,
  PROPERTIES,
  getDestination,
  getEstate,
  getProperty,
  heroKeyOf,
  housesOf,
  photoKeyOf,
  type Estate,
  type FactIcon,
  type Property,
  type Rates,
} from "@/content/properties";
import { REVIEWS, formatStay, type Review } from "@/content/reviews";
import { CONTACTS, LOCALES, type I18n, type Locale } from "@/content/site";
import { cardFactsOf, factsOf } from "@/lib/facts";
import { photoAt, photosOf } from "@/lib/photos";
import { isLocale, languages, routes } from "@/lib/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = [...ESTATES.map((e) => e.slug), ...PROPERTIES.map((p) => p.slug)];
  return LOCALES.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const l = locale as Locale;
  const p = getProperty(slug);
  const e = getEstate(slug);
  const subject = p ?? e;
  if (!subject) return {};

  const place = getDestination(subject.destination).name[l];
  // "Perle des Sables — Marrakech": the property name leads, so a search for it finds the page.
  const title = `${subject.title} — ${place}`;
  const description = `${subject.tagline[l]} ${subject.intro[0][l]}`.slice(0, 300);
  const photo = p ? photoAt(photoKeyOf(p), p.hero) : photoAt(e!.photoKey, e!.hero);

  return {
    title,
    description,
    alternates: {
      canonical: routes.property(l, slug),
      languages: languages((x) => routes.property(x, slug)),
    },
    openGraph: {
      title,
      description,
      url: routes.property(l, slug),
      images: photo ? [{ url: photo.src, width: photo.width, height: photo.height }] : [],
    },
  };
}

export default async function DetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;

  const p = getProperty(slug);
  if (p) return <PropertyView p={p} locale={locale} />;
  const e = getEstate(slug);
  if (e) return <EstateView e={e} locale={locale} />;
  notFound();
}

/* ---- Shared pieces ------------------------------------------------------ */

const wrap = "mx-auto max-w-[80rem] px-5 sm:px-8";

function SectionHead({ title, aside }: { title: string; aside?: string }) {
  return (
    <div className="mb-8 flex flex-col gap-1.5 border-t border-line pt-8 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <h2 className="overline">{title}</h2>
      {aside && (
        <p className="text-[0.75rem] tracking-[0.14em] uppercase text-muted">{aside}</p>
      )}
    </div>
  );
}

/** The row of icons under the hero: capacity, pool, hammam, gym… */
function FactStrip({ facts }: { facts: { icon: FactIcon; label: string }[] }) {
  if (facts.length === 0) return null;
  return (
    <section className="border-b border-line bg-bone-deep">
      <ul className={`${wrap} flex flex-wrap items-center gap-x-9 gap-y-4 py-6`}>
        {facts.map((f) => (
          <li key={f.label} className="flex items-center gap-2.5 text-[0.8125rem] text-ink-soft">
            <span className="text-brass">
              <FactGlyph name={f.icon} />
            </span>
            {f.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

function List({ heading, items, locale }: { heading: string; items: I18n[]; locale: Locale }) {
  if (!items.length) return null;
  return (
    <section className={items.length > 10 ? "lg:col-span-2" : undefined}>
      <h3 className="display text-[clamp(1.5rem,3vw,2rem)]">{heading}</h3>
      <ul
        className={`mt-6 space-y-3 ${items.length > 10 ? "lg:columns-2 lg:gap-x-20 lg:space-y-0" : ""}`}
      >
        {items.map((item) => (
          <li
            key={item[locale]}
            className="flex gap-3.5 break-inside-avoid text-[0.875rem] leading-[1.7] text-ink-soft lg:mb-3"
          >
            <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-brass" />
            {item[locale]}
          </li>
        ))}
      </ul>
    </section>
  );
}

const PRICE_LOCALE: Record<Locale, string> = { fr: "fr-FR", en: "en-GB", es: "es-ES" };

const euros = (v: number, locale: Locale) =>
  new Intl.NumberFormat(PRICE_LOCALE[locale], {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    useGrouping: "always",
  }).format(v);

/** Nightly rates by season, then the calendar that says which season applies when. */
function RatesSection({ rates, locale }: { rates: Rates; locale: Locale }) {
  const d = t(locale).property;
  const head = "pb-3 text-left text-[0.7rem] font-normal tracking-[0.16em] uppercase text-muted";
  const cell = "border-t border-line py-3.5 align-top text-[0.875rem] leading-[1.6]";
  return (
    <section className={`${wrap} pb-24 sm:pb-32`}>
      <SectionHead title={d.rates(rates.period)} />
      <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th scope="col" className={head}>{d.rateSeason}</th>
                <th scope="col" className={`${head} text-right`}>{d.ratePrice}</th>
                <th scope="col" className={`${head} text-right`}>{d.rateMin}</th>
              </tr>
            </thead>
            <tbody>
              {rates.seasons.map((r) => (
                <tr key={r.season.fr}>
                  <th scope="row" className={`${cell} pr-4 text-left font-normal text-ink-soft`}>
                    {r.season[locale]}
                  </th>
                  <td className={`${cell} display pr-4 text-right text-[1.375rem] leading-none whitespace-nowrap`}>
                    {euros(r.price, locale)}
                  </td>
                  <td className={`${cell} text-right whitespace-nowrap text-muted`}>{d.nights(r.minNights)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="mt-8 space-y-2.5">
            {rates.notes.map((n) => (
              <li key={n.fr} className="flex gap-3.5 text-[0.8125rem] leading-[1.7] text-ink-soft">
                <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-brass" />
                {n[locale]}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="display text-[clamp(1.5rem,3vw,2rem)]">{d.rateCalendar}</h3>
          <table className="mt-6 w-full border-collapse">
            <thead className="sr-only">
              <tr>
                <th scope="col">{d.rateDates}</th>
                <th scope="col">{d.rateSeason}</th>
              </tr>
            </thead>
            <tbody>
              {rates.calendar.map((c) => (
                <tr key={c.dates.fr}>
                  <td className={`${cell} pr-4 text-ink-soft`}>{c.dates[locale]}</td>
                  <td className={`${cell} text-right`}>
                    <span className="text-ink">{c.season[locale]}</span>
                    {c.note && <span className="block text-[0.75rem] text-muted">{c.note[locale]}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Intro({ paragraphs, locale, aside }: { paragraphs: I18n[]; locale: Locale; aside: React.ReactNode }) {
  return (
    <section className={`${wrap} py-20 sm:py-28`}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="pt-2">{aside}</div>
        <div className="max-w-2xl space-y-6">
          {paragraphs.map((para, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "display text-[clamp(1.4rem,3vw,2.1rem)] leading-[1.4] text-ink"
                  : "text-[0.9375rem] leading-[1.85] text-ink-soft"
              }
            >
              {para[locale]}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews({ reviews, locale }: { reviews: Review[]; locale: Locale }) {
  const d = t(locale);
  if (!reviews.length) return null;
  return (
    <section className={`${wrap} pb-24 sm:pb-32`}>
      <SectionHead title={d.property.reviews} />
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        {reviews.slice(0, 4).map((r) => (
          <figure key={r.id}>
            <blockquote lang={r.lang}>
              <p className="display text-[1.35rem] leading-[1.4]">“{r.title}”</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.85] text-ink-soft">{r.body[0]}</p>
            </blockquote>
            <figcaption className="mt-4 text-[0.75rem] tracking-[0.16em] uppercase text-muted">
              {r.author}
              <span className="mx-2.5 text-line">·</span>
              {formatStay(r.stayed, locale)}
            </figcaption>
          </figure>
        ))}
      </div>
      <Link
        href={routes.reviews(locale)}
        className="group mt-12 inline-flex items-center gap-4 border-b border-line pb-2 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
      >
        {d.home.reviewsCta}
        <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
      </Link>
    </section>
  );
}

function Location({ subject, locale }: { subject: Property | Estate; locale: Locale }) {
  const d = t(locale);
  return (
    <section className={`${wrap} pb-24 sm:pb-32`}>
      <SectionHead title={d.property.location} />
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <p className="display text-[1.6rem] leading-snug">{subject.location.label[locale]}</p>
          {subject.location.access && (
            <p className="mt-3 text-[0.9375rem] text-ink-soft">{subject.location.access[locale]}</p>
          )}
          <p className="mt-4 text-[0.875rem] leading-[1.7] text-muted">{d.property.locationNote}</p>
        </div>
        <MapEmbed
          location={subject.location}
          title={`${d.property.location} — ${subject.title}`}
          openLabel={d.property.openMap}
        />
      </div>
    </section>
  );
}

function Enquire({
  subject,
  locale,
}: {
  subject: Property | Estate;
  locale: Locale;
}) {
  const d = t(locale);
  const dest = getDestination(subject.destination);
  const message = d.contact.aboutProperty(subject.title, dest.name[locale]);
  return (
    <section className="bg-bone-deep">
      <div className={`${wrap} py-20 sm:py-28`}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <p className="overline pt-2">{d.home.contactOverline}</p>
          <div>
            <h2 className="display max-w-xl text-[clamp(1.9rem,4.4vw,2.75rem)]">
              {d.property.enquire}
            </h2>
            <p className="mb-9 mt-5 max-w-lg text-[0.9375rem] leading-[1.85] text-ink-soft">
              {d.property.enquireBody(CONTACTS[subject.destination].label[locale])}
            </p>
            <ContactCard
              locale={locale}
              destination={subject.destination}
              message={message}
              subject={`${d.contact.subject} — ${subject.title}`}
              bookingUrl={"bookingUrl" in subject ? subject.bookingUrl : undefined}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Property ---------------------------------------------------------- */

function PropertyView({ p, locale }: { p: Property; locale: Locale }) {
  const d = t(locale);
  const key = photoKeyOf(p);
  const photos = photosOf(key);
  const ownPhotos = Boolean(p.photoKey);
  const dest = getDestination(p.destination);
  const estate = p.estate ? getEstate(p.estate) : undefined;
  const neighbour = p.adjoining ? getProperty(p.adjoining) : undefined;
  const subject = `${p.title}, ${dest.name[locale]}`;
  const facts = factsOf(p, locale);

  const bedroomPhotos = p.bedrooms.flatMap((b) =>
    b.photos.map((n) => ({
      photo: photos[n - 1],
      caption: b.detail ? `${b.name[locale]} · ${b.detail[locale]}` : b.name[locale],
    })),
  ).filter((x) => x.photo);

  const reviews = REVIEWS.filter((r) => r.property === p.slug);

  // Related: the other houses of the estate, the adjoining villa, or elsewhere.
  const related = estate
    ? housesOf(estate.slug).filter((h) => h.slug !== p.slug)
    : neighbour
      ? [neighbour]
      : PROPERTIES.filter((o) => o.destination !== p.destination && !o.estate).slice(0, 3);
  const relatedTitle = estate ? d.estate.otherHouses : d.property.otherProperties;

  return (
    <>
      <Hero photoKey={heroKeyOf(p)} minHeight="min-h-[86svh]">
        <p className="text-[0.7rem] tracking-[0.22em] uppercase text-white/75">
          {estate ? (
            <Link
              href={routes.property(locale, estate.slug)}
              className="underline-offset-4 hover:underline"
            >
              {estate.title}
            </Link>
          ) : (
            p.kind[locale]
          )}
          <span className="mx-2.5 text-white/40">·</span>
          {p.locality[locale]}
        </p>
        <h1 className="display mt-4 text-[clamp(2.5rem,8vw,5.5rem)] text-white">{p.title}</h1>
        <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-white/80 sm:text-base">
          {p.tagline[locale]}
        </p>
      </Hero>

      <FactStrip facts={facts} />

      <Intro
        paragraphs={p.intro}
        locale={locale}
        aside={
          <>
            <p className="overline">{dest.name[locale]}</p>
            {estate && (
              <div className="mt-6 max-w-xs border-l border-brass pl-5">
                <p className="text-[0.7rem] tracking-[0.18em] uppercase text-muted">
                  {d.estate.partOf}
                </p>
                <Link
                  href={routes.property(locale, estate.slug)}
                  className="display mt-1 inline-block text-xl transition-colors hover:text-brass-deep"
                >
                  {estate.title}
                </Link>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">
                  {d.estate.togetherBody}
                </p>
              </div>
            )}
            {neighbour && (
              <div className="mt-6 max-w-xs border-l border-brass pl-5">
                <p className="text-[0.7rem] tracking-[0.18em] uppercase text-muted">
                  {d.property.adjoiningTitle}
                </p>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-soft">
                  {d.property.adjoiningBody(neighbour.title)}
                </p>
                <Link
                  href={routes.property(locale, neighbour.slug)}
                  className="group mt-3 inline-flex items-center gap-3 text-[0.8125rem] tracking-[0.12em] uppercase transition-colors hover:text-brass-deep"
                >
                  {neighbour.title}
                  <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
              </div>
            )}
            {p.bookingUrl && (
              <a
                href={p.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 text-[0.8125rem] tracking-[0.12em] uppercase transition-colors hover:text-brass-deep"
              >
                {d.contact.bookOnline}
                <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </a>
            )}
          </>
        }
      />

      <section className={`${wrap} pb-24 sm:pb-32`}>
        <SectionHead title={d.property.gallery} aside={`${photos.length} ${d.property.photos}`} />
        <p className="mb-8 text-[0.8125rem] text-muted">
          {ownPhotos ? d.property.galleryHint : d.property.photosSoon}
        </p>
        <Gallery
          photos={photos}
          locale={locale}
          subject={subject}
          preview={12}
          showAllLabel={d.property.showAll(photos.length)}
        />
      </section>

      {bedroomPhotos.length > 0 && (
        <section className={`${wrap} pb-24 sm:pb-32`}>
          <SectionHead title={d.property.bedrooms} />
          <Gallery
            photos={bedroomPhotos.map((b) => b.photo)}
            captions={bedroomPhotos.map((b) => b.caption)}
            locale={locale}
            subject={subject}
          />
        </section>
      )}

      {p.rates && <RatesSection rates={p.rates} locale={locale} />}

      {[p.amenities, p.included, p.extras, p.conditions].some((x) => x.length) && (
        <section className="mb-24 bg-bone-deep sm:mb-32">
          <div className={`${wrap} py-20 sm:py-28`}>
            <h2 className="overline border-t border-line pt-8">{d.property.details}</h2>
            <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-x-20">
              <List heading={d.property.amenities} items={p.amenities} locale={locale} />
              <List heading={d.property.included} items={p.included} locale={locale} />
              <List heading={d.property.extras} items={p.extras} locale={locale} />
              <List heading={d.property.conditions} items={p.conditions} locale={locale} />
              {p.more?.map((s) => (
                <List key={s.heading.fr} heading={s.heading[locale]} items={s.items} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      {p.videos && p.videos.length > 0 && (
        <section className={`${wrap} pb-24 sm:pb-32`}>
          <SectionHead title={d.property.videos} />
          <div className="grid gap-8 md:grid-cols-2">
            {p.videos.map((v) => (
              <video
                key={v.src}
                src={v.src}
                poster={v.poster}
                controls
                preload="none"
                playsInline
                title={v.title[locale]}
                className="aspect-video w-full bg-night"
              />
            ))}
          </div>
        </section>
      )}

      {p.plans && p.plans.length > 0 && (
        <section className={`${wrap} pb-24 sm:pb-32`}>
          <SectionHead title={d.property.plans} />
          <ul className="space-y-3">
            {p.plans.map((pl) => (
              <li key={pl.src}>
                <a
                  href={pl.src}
                  target="_blank"
                  rel="noopener"
                  className="text-[0.9375rem] underline underline-offset-4 hover:text-brass-deep"
                >
                  {pl.title[locale]}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <Location subject={p} locale={locale} />
      <Reviews reviews={reviews} locale={locale} />
      <Enquire subject={p} locale={locale} />

      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead title={relatedTitle} />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {related.map((o) => (
            <PropertyCard
              key={o.slug}
              href={routes.property(locale, o.slug)}
              photo={photoAt(photoKeyOf(o), o.hero)!}
              overline={o.locality[locale]}
              title={o.title}
              text={o.tagline[locale]}
            />
          ))}
        </div>
        <Link
          href={estate ? routes.property(locale, estate.slug) : `${routes.home(locale)}#${p.destination}`}
          className="group mt-12 inline-flex items-center gap-4 border-b border-line pb-2 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {estate ? d.estate.seeEstate : d.property.backToAll}
          <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
        </Link>
      </section>
    </>
  );
}

/* ---- Estate ------------------------------------------------------------ */

function EstateView({ e, locale }: { e: Estate; locale: Locale }) {
  const d = t(locale);
  const dest = getDestination(e.destination);
  const houses = housesOf(e.slug);
  const photos = photosOf(e.photoKey);
  const reviews = REVIEWS.filter((r) => houses.some((h) => h.slug === r.property));
  const feature = e.feature;
  const featurePhoto = feature && photoAt(e.photoKey, feature.photo);

  return (
    <>
      <Hero photoKey={e.photoKey} minHeight="min-h-[86svh]">
        <p className="text-[0.7rem] tracking-[0.22em] uppercase text-white/75">
          {e.kind[locale]}
          <span className="mx-2.5 text-white/40">·</span>
          {dest.name[locale]}
        </p>
        <h1 className="display mt-4 text-[clamp(2.5rem,8vw,5.5rem)] text-white">{e.title}</h1>
        <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-white/80 sm:text-base">
          {e.tagline[locale]}
        </p>
      </Hero>

      <FactStrip facts={e.highlights.map((h) => ({ icon: h.icon, label: h.label[locale] }))} />

      <Intro
        paragraphs={e.intro}
        locale={locale}
        aside={<p className="overline">{d.estate.grounds}</p>}
      />

      <section className={`${wrap} pb-24 sm:pb-32`}>
        <SectionHead title={d.estate.houses} />
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          {houses.map((h) => (
            <PropertyCard
              key={h.slug}
              href={routes.property(locale, h.slug)}
              photo={photoAt(photoKeyOf(h), h.hero)!}
              overline={e.title}
              title={h.title}
              text={h.tagline[locale]}
              {...cardFactsOf(h, locale)}
              large
              sizes="(min-width: 768px) 30vw, 92vw"
            />
          ))}
        </div>
      </section>

      {feature && featurePhoto && (
        <section className={`${wrap} pb-24 sm:pb-32`}>
          <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-14">
            <div className="overflow-hidden bg-bone-deep">
              <Image
                src={featurePhoto.src}
                alt={feature.title[locale]}
                width={featurePhoto.width}
                height={featurePhoto.height}
                placeholder="blur"
                blurDataURL={featurePhoto.blur}
                sizes="(min-width: 1024px) 55vw, 92vw"
                quality={60}
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div>
              <p className="overline">{d.estate.grounds}</p>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.6rem)]">{feature.title[locale]}</h2>
              <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.85] text-ink-soft">{feature.text[locale]}</p>
            </div>
          </div>
        </section>
      )}

      <section className="mb-24 bg-bone-deep sm:mb-32">
        <div className={`${wrap} py-20 sm:py-28`}>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-x-20">
            <div>
              <h2 className="display text-[clamp(1.8rem,3.6vw,2.6rem)]">{d.estate.together}</h2>
              <p className="mt-6 max-w-lg text-[0.9375rem] leading-[1.85] text-ink-soft">
                {d.estate.togetherBody}
              </p>
            </div>
            <List heading={d.estate.grounds} items={e.grounds} locale={locale} />
          </div>
        </div>
      </section>

      <section className={`${wrap} pb-24 sm:pb-32`}>
        <SectionHead title={d.property.gallery} aside={`${photos.length} ${d.property.photos}`} />
        <p className="mb-8 text-[0.8125rem] text-muted">{d.property.galleryHint}</p>
        <Gallery
          photos={photos}
          captions={photos.map((_, i) => {
            const slug = e.photoHouses[i];
            return slug ? getProperty(slug)?.title ?? d.estate.grounds : d.estate.grounds;
          })}
          locale={locale}
          subject={`${e.title}, ${dest.name[locale]}`}
        />
      </section>

      <Location subject={e} locale={locale} />
      <Reviews reviews={reviews} locale={locale} />
      <Enquire subject={e} locale={locale} />
    </>
  );
}
