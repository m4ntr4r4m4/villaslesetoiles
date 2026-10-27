import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { t } from "@/content/dictionary";
import { LOCALES, LOCALE_TAG, SITE, type Locale } from "@/content/site";
import { isLocale, languages, routes } from "@/lib/routes";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  // Only 300 is used (.display); 400 was ~30KB of dead payload.
  weight: ["300"],
  display: "swap",
  variable: "--font-cormorant",
});

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: d.htmlTitle,
      template: `%s — ${SITE.name}`,
    },
    description: d.metaDescription,
    alternates: {
      canonical: `/${locale}`,
      languages: languages(routes.home),
    },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: d.htmlTitle,
      description: d.metaDescription,
      url: `/${locale}`,
      locale: LOCALE_TAG[locale].replace("-", "_"),
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) =>
        LOCALE_TAG[l].replace("-", "_"),
      ),
      images: [{ url: "/opengraph.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.htmlTitle,
      description: d.metaDescription,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={cormorant.variable}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bone"
        >
          {t(locale).skip}
        </a>
        <Header locale={locale as Locale} />
        <main id="main">{children}</main>
        <Footer locale={locale as Locale} />
      </body>
    </html>
  );
}
