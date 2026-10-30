export const LOCALES = ["fr", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

/** A string that exists in every language. */
export type I18n = Record<Locale, string>;

/** BCP 47 tags, for Intl formatting and Open Graph. */
export const LOCALE_TAG: Record<Locale, string> = {
  fr: "fr-FR",
  en: "en-GB",
  es: "es-ES",
};

export const SITE = {
  name: "Villas Les Étoiles",
  domain: "villaslesetoiles.com",
  url: "https://villaslesetoiles.com",
  /** Shown discreetly (footer, "about" line) — never as the booking contact. */
  owner: {
    name: "Julia Genoyer",
    role: { fr: "Propriétaire", en: "Owner", es: "Propietaria" } satisfies I18n,
  },
  credit: "marclacroixphotographie.com",
} as const;

export type DestinationKey = "marrakech" | "megeve" | "bali";

export type Contact = {
  /** Who answers, e.g. "Équipe Marrakech". */
  label: I18n;
  /** E.164, no spaces — used to build the wa.me link. */
  phone: string;
  phoneDisplay: string;
  email: string;
  /** Instagram handle, without the @. */
  instagram?: string;
  /**
   * True until the owner sends the final details for this destination
   * (cahier des charges §7). Flagged on the /fr/validation page.
   */
  provisional: boolean;
};

/**
 * One contact per destination: each property sends its enquiries to the team
 * in charge of its destination. Marrakech and Bali are final; Megève has its
 * final number (Boutiq Chalet) but still falls back to the historic email
 * address until its own arrives.
 */
export const CONTACTS: Record<DestinationKey, Contact> = {
  marrakech: {
    label: { fr: "Équipe Marrakech", en: "Marrakech team", es: "Equipo de Marrakech" },
    phone: "+212621811815",
    phoneDisplay: "+212 6 21 81 18 15",
    email: "etoiledessables.marrakech@gmail.com",
    instagram: "etoiledessables.marrakech",
    provisional: false,
  },
  megeve: {
    label: { fr: "Équipe Megève", en: "Megève team", es: "Equipo de Megève" },
    // Layla, Boutiq Chalet. No email given yet: the historic address stays.
    phone: "+33761849696",
    phoneDisplay: "+33 7 61 84 96 96",
    email: "genoyerjulia@gmail.com",
    provisional: true,
  },
  bali: {
    label: { fr: "Équipe Bali", en: "Bali team", es: "Equipo de Bali" },
    phone: "+6282339893385",
    phoneDisplay: "+62 823-3989-3385",
    email: "info@baliexception.com",
    provisional: false,
  },
};

export const waLink = (contact: Contact, message?: string) =>
  `https://wa.me/${contact.phone.replace(/\D/g, "")}` +
  (message ? `?text=${encodeURIComponent(message)}` : "");

/**
 * A mailto: query is not form data: RFC 6068 wants percent-encoding, so a
 * space has to be %20. URLSearchParams would encode it as "+", which mail
 * clients then show as a literal plus sign. Newlines are normalised to CRLF,
 * the line break the spec's own examples use.
 */
const mailParam = (value: string) =>
  encodeURIComponent(value.replace(/\r?\n/g, "\r\n"));

export const mailLink = (contact: Contact, subject?: string, body?: string) => {
  const q = [
    subject && `subject=${mailParam(subject)}`,
    body && `body=${mailParam(body)}`,
  ]
    .filter(Boolean)
    .join("&");
  return `mailto:${contact.email}${q ? `?${q}` : ""}`;
};
