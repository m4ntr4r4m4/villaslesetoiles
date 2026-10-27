import { LOCALES, type Locale } from "@/content/site";

export const isLocale = (v: string): v is Locale =>
  (LOCALES as readonly string[]).includes(v);

/** Localised path segment for the reviews page. */
export const REVIEWS_SEGMENT: Record<Locale, string> = {
  fr: "avis",
  en: "reviews",
  es: "opiniones",
};

export const routes = {
  home: (l: Locale) => `/${l}`,
  /** Properties and the estate share this pattern. */
  property: (l: Locale, slug: string) => `/${l}/${slug}`,
  reviews: (l: Locale) => `/${l}/${REVIEWS_SEGMENT[l]}`,
  contact: (l: Locale) => `/${l}/contact`,
};

/**
 * The same page in another language. Property slugs are identical across
 * locales, so only the reviews segment needs translating.
 */
export function alternatePath(from: Locale, to: Locale, segments: string[]) {
  const [first, ...rest] = segments;
  if (!first) return routes.home(to);
  if (first === REVIEWS_SEGMENT[from]) return routes.reviews(to);
  return `/${to}/${[first, ...rest].join("/")}`;
}

/** hreflang map for `alternates.languages`, built from a path builder. */
export const languages = (path: (l: Locale) => string) => ({
  ...Object.fromEntries(LOCALES.map((l) => [l, path(l)])),
  "x-default": path("fr"),
});
