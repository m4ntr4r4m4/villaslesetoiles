import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactCard } from "@/components/ContactCard";
import { EnquiryForm } from "@/components/EnquiryForm";
import { t } from "@/content/dictionary";
import { DESTINATIONS, ESTATES, propertiesOf } from "@/content/properties";
import { LOCALES, type Locale } from "@/content/site";
import { isLocale, languages, routes } from "@/lib/routes";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return {
    title: d.contact.title,
    description: d.contact.intro,
    alternates: {
      canonical: routes.contact(locale),
      languages: languages(routes.contact),
    },
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const d = t(locale);

  return (
    <section className="mx-auto max-w-[80rem] px-5 pb-24 pt-32 sm:px-8 sm:pb-32 sm:pt-40">
      <p className="overline">{d.contact.overline}</p>
      <h1 className="display mt-5 max-w-3xl text-[clamp(2.25rem,6.5vw,4.25rem)]">
        {d.contact.title}
      </h1>
      <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.85] text-ink-soft">
        {d.contact.intro}
      </p>

      <div className="mt-16 max-w-3xl border-t border-line pt-12">
        <h2 className="display text-[clamp(1.6rem,3.4vw,2.25rem)]">{d.contact.formTitle}</h2>
        <p className="mt-4 max-w-lg text-[0.9375rem] leading-[1.85] text-ink-soft">
          {d.contact.formHint}
        </p>
        <EnquiryForm locale={locale} />
      </div>

      <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-3 md:gap-8">
        {DESTINATIONS.map((dest) => (
          <div key={dest.key}>
            <p className="overline mb-3">{dest.name[locale]}</p>
            <ContactCard
              locale={locale}
              destination={dest.key}
              covers={[
                ...ESTATES.filter((e) => e.destination === dest.key).map((e) => e.title),
                ...propertiesOf(dest.key)
                  .filter((p) => !p.estate)
                  .map((p) => p.title),
              ]}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
