import Link from "next/link";
import { t } from "@/content/dictionary";
import { REVIEWS, formatStay } from "@/content/reviews";
import { getProperty } from "@/content/properties";
import type { Locale } from "@/content/site";
import { routes } from "@/lib/routes";
import { Arrow } from "@/components/Icons";

export function ReviewsScreen({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <>
      <section className="mx-auto max-w-[80rem] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
        <p className="overline">{d.reviews.overline}</p>
        <h1 className="display mt-5 max-w-3xl text-[clamp(2.25rem,6.5vw,4.25rem)]">
          {d.reviews.title}
        </h1>
        <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.85] text-ink-soft">
          {d.reviews.intro}
        </p>
      </section>

      <section className="mx-auto max-w-[80rem] px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="border-t border-line">
          {REVIEWS.map((r) => {
            const property = getProperty(r.property);
            return (
              <article
                key={r.id}
                className="grid gap-6 border-b border-line py-12 sm:py-16 lg:grid-cols-[1fr_2.1fr] lg:gap-16"
              >
                <header className="lg:pt-2">
                  <p className="display text-2xl text-ink">{r.author}</p>
                  <p className="mt-2 text-[0.75rem] tracking-[0.14em] uppercase text-muted">
                    {d.reviews.stayed} {formatStay(r.stayed, locale)}
                  </p>
                  {property && (
                    <Link
                      href={routes.property(locale, property.slug)}
                      className="mt-3 inline-block text-[0.8125rem] text-muted underline underline-offset-4 transition-colors hover:text-brass-deep"
                    >
                      {property.title}
                    </Link>
                  )}
                </header>

                <div lang={r.lang}>
                  <h2 className="display text-[clamp(1.35rem,2.8vw,1.95rem)] leading-[1.35]">
                    “{r.title}”
                  </h2>
                  <div className="mt-5 space-y-4">
                    {r.body.map((para, i) => (
                      <p
                        key={i}
                        className="text-[0.9375rem] leading-[1.85] text-ink-soft"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <Link
          href={routes.contact(locale)}
          className="group mt-14 inline-flex items-center gap-4 border-b border-line pb-2 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {d.property.enquire}
          <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
        </Link>
      </section>
    </>
  );
}
