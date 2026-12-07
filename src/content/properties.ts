import type { DestinationKey, I18n } from "./site";

export type FactIcon =
  | "area"
  | "bed"
  | "bath"
  | "guests"
  | "pool"
  | "spa"
  | "view"
  | "staff"
  | "sauna"
  | "gym"
  | "court"
  | "golf"
  | "link";

export type Fact = {
  icon: FactIcon;
  label: I18n;
  /** Shorter wording for the property cards, when `label` is too long. */
  short?: I18n;
};

export type Section = { heading: I18n; items: I18n[] };

/** Prices are in euros, per night, for the whole house. */
export type Rates = {
  /** e.g. "2026/2027". */
  period: string;
  seasons: { season: I18n; price: number; minNights: number }[];
  calendar: { dates: I18n; season: I18n; note?: I18n }[];
  notes: I18n[];
};

export type Location = {
  /** Shown under the map, e.g. "La Palmeraie, Marrakech". */
  label: I18n;
  lat: number;
  lng: number;
  zoom: number;
  /** Travel times, e.g. "Médina à 15 minutes". */
  access?: I18n;
};

export type Bedroom = {
  name: I18n;
  /** Bedding and bathroom, when known. */
  detail?: I18n;
  /** 1-based gallery positions showing this room. */
  photos: number[];
};

/** Things the owner still has to provide. French only: for /fr/validation. */
type Pending = string[];

export type Destination = {
  key: DestinationKey;
  name: I18n;
  country: I18n;
  /** One line under the destination name on the home page. */
  line: I18n;
  /** HEROES key for the home triptych. */
  heroKey: string;
};

export type Estate = {
  slug: string;
  destination: DestinationKey;
  title: string;
  kind: I18n;
  tagline: I18n;
  intro: I18n[];
  /** Shared grounds and facilities. */
  grounds: I18n[];
  /**
   * Chips under the hero: what the houses offer between them, from their own
   * `highlights`. Keep in step with the houses.
   */
  highlights: Fact[];
  photoKey: string;
  /**
   * For each gallery photo, in order, the house it shows (a property slug),
   * or null for the shared grounds. Used as captions on the estate page.
   */
  photoHouses: (string | null)[];
  hero: number;
  /** A shared facility shown in its own section, with a gallery photo. */
  feature?: { title: I18n; text: I18n; photo: number };
  location: Location;
  pending: Pending;
};

export type Property = {
  slug: string;
  destination: DestinationKey;
  /** Slug of the estate this house belongs to. */
  estate?: string;
  /** Slug of the adjoining villa (Bali). */
  adjoining?: string;
  /** Direct booking page run by the local team, when there is one. */
  bookingUrl?: string;
  /** Full display name, e.g. "Villa Hatari". */
  title: string;
  kind: I18n;
  locality: I18n;
  tagline: I18n;
  intro: I18n[];
  capacity: { bedrooms?: number; bathrooms?: number; guests?: number; area?: number };
  /** Short chips under the hero, beyond the capacity figures. */
  highlights: Fact[];
  amenities: I18n[];
  included: I18n[];
  extras: I18n[];
  conditions: I18n[];
  /** Any further block, e.g. bed sizes. */
  more?: Section[];
  /** Nightly rates by season, from the owner's price grid. */
  rates?: Rates;
  bedrooms: Bedroom[];
  location: Location;
  /** Key into PHOTOS; falls back to the estate's photos when absent. */
  photoKey?: string;
  /** HEROES key; defaults to photoKey. */
  heroKey?: string;
  /** 1-based gallery position used for cards. */
  hero: number;
  /** Future additions (§8): presentation videos and floor plans. */
  videos?: { src: string; poster?: string; title: I18n }[];
  plans?: { src: string; title: I18n }[];
  pending: Pending;
};

/* ------------------------------------------------------------------------ */

const ALL_DESTINATIONS: Destination[] = [
  {
    key: "marrakech",
    name: { fr: "Marrakech", en: "Marrakech", es: "Marrakech" },
    country: { fr: "Maroc", en: "Morocco", es: "Marruecos" },
    line: {
      fr: "Le domaine Étoile des Sables et Villa Inaïa, entre oliviers et palmiers.",
      en: "The Étoile des Sables estate and Villa Inaïa, among olive and palm trees.",
      es: "El dominio Étoile des Sables y Villa Inaïa, entre olivos y palmeras.",
    },
    heroKey: "perle",
  },
  {
    key: "megeve",
    name: { fr: "Megève", en: "Megève", es: "Megève" },
    country: { fr: "Alpes françaises", en: "French Alps", es: "Alpes franceses" },
    line: {
      fr: "Un chalet en vieux bois face au Mont-Blanc.",
      en: "An old-timber chalet facing Mont Blanc.",
      es: "Un chalet de madera antigua frente al Mont Blanc.",
    },
    heroKey: "megeve",
  },
  {
    key: "bali",
    name: { fr: "Bali", en: "Bali", es: "Bali" },
    country: { fr: "Indonésie", en: "Indonesia", es: "Indonesia" },
    line: {
      fr: "Deux villas mitoyennes à Umalas, près de Canggu.",
      en: "Two adjoining villas in Umalas, near Canggu.",
      es: "Dos villas contiguas en Umalas, cerca de Canggu.",
    },
    heroKey: "hatari",
  },
];

/* ------------------------------------------------------------------------ */

const MARRAKECH_PALMERAIE: Location = {
  label: {
    fr: "Domaine Étoile des Sables, Palmeraie — Marrakech, Maroc",
    en: "Étoile des Sables estate, Palmeraie — Marrakech, Morocco",
    es: "Dominio Étoile des Sables, Palmeraie — Marrakech, Marruecos",
  },
  lat: 31.67,
  lng: -7.96,
  zoom: 11,
};

const ESTATE_CONDITIONS_PENDING =
  "Conditions de location (caution, durée minimale, acompte) à confirmer pour cette maison.";

/* Wording shared by the owner's sheets for Perle, Casa (Kasbah) and Inaïa. */
const COOK: I18n = {
  fr: "Cuisinière sur place : elle prépare vos repas à la demande (menu payant), avec un menu unique pour tout le groupe, choisi la veille",
  en: "Cook on site: meals prepared on request (charged per menu), with a single menu for the whole group, chosen the day before",
  es: "Cocinera en la casa: prepara sus comidas a petición (menú de pago), con un menú único para todo el grupo, elegido la víspera",
};
const HOUSEKEEPING: I18n = {
  fr: "Ménage pendant tout le séjour",
  en: "Housekeeping throughout your stay",
  es: "Limpieza durante toda la estancia",
};
const STAFF: I18n = {
  fr: "Personnel de maison inclus pendant tout le séjour",
  en: "House staff included throughout your stay",
  es: "Personal de servicio incluido durante toda la estancia",
};
const SHARED_COURT: I18n = {
  fr: "Terrain multisport (pickleball, basket, mini-foot, volley), partagé avec les maisons du domaine",
  en: "Multi-sport court (pickleball, basketball, five-a-side football, volleyball), shared with the estate’s houses",
  es: "Pista multideporte (pickleball, baloncesto, minifútbol, voleibol), compartida con las casas del dominio",
};
const NO_EVENTS: I18n = {
  fr: "Fêtes et événements non autorisés",
  en: "No parties or events",
  es: "No se permiten fiestas ni eventos",
};
const NO_PETS: I18n = { fr: "Animaux non admis", en: "No pets", es: "No se admiten animales" };
const KING_BED: I18n = { fr: "Lit king size", en: "King-size bed", es: "Cama king size" };

/* Seasons of the 2026/2027 price grid, shared by the Marrakech houses. */
const SEASON = {
  low: { fr: "Basse saison", en: "Low season", es: "Temporada baja" },
  mid: { fr: "Moyenne saison", en: "Mid season", es: "Temporada media" },
  high: { fr: "Haute saison", en: "High season", es: "Temporada alta" },
  school: { fr: "Vacances scolaires", en: "School holidays", es: "Vacaciones escolares" },
  christmas: { fr: "Noël", en: "Christmas", es: "Navidad" },
  newYear: { fr: "Nouvel An", en: "New Year", es: "Año Nuevo" },
  easter: { fr: "Pâques", en: "Easter", es: "Semana Santa" },
} satisfies Record<string, I18n>;

const dakarNote = (peak: number, low = 15): I18n => ({
  fr: `Période du Dakar, du 20 au 26 janvier : + ${low} à + ${peak} %`,
  en: `Dakar week, 20–26 January: +${low} to +${peak}%`,
  es: `Semana del Dakar, del 20 al 26 de enero: + ${low} a + ${peak} %`,
});

/** Surcharge on the nights of the Dakar week: `low` on 20, 21, 25 and 26 January, `peak` on 22–24 January. */
const dakarSurcharge = (peak: number, low = 15): I18n => ({
  fr: `Période du Dakar (20 au 26 janvier 2027) : + ${low} % les nuits du 20, 21, 25 et 26 janvier, + ${peak} % les nuits du 22, 23 et 24 janvier.`,
  en: `Dakar week (20–26 January 2027): +${low}% on the nights of 20, 21, 25 and 26 January, +${peak}% on the nights of 22, 23 and 24 January.`,
  es: `Semana del Dakar (20 – 26 de enero de 2027): + ${low} % las noches del 20, 21, 25 y 26 de enero, + ${peak} % las noches del 22, 23 y 24 de enero.`,
});

/** A whole-euro amount, written the way each language writes prices. */
const eur = (n: number): I18n => {
  const group = (sep: string) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return { fr: `${group(" ")} €`, en: `€${group(",")}`, es: `${group(".")} €` };
};

/** Dakar week at fixed nightly prices: `shoulder` on 20, 21, 25 and 26 January, `peak` on 22–24 January. */
const dakarPricesNote = (shoulder: number, peak: number): I18n => {
  const [a, b] = [eur(shoulder), eur(peak)];
  return {
    fr: `Période du Dakar, du 20 au 26 janvier : ${a.fr} à ${b.fr} la nuit`,
    en: `Dakar week, 20–26 January: ${a.en} to ${b.en} per night`,
    es: `Semana del Dakar, del 20 al 26 de enero: de ${a.es} a ${b.es} por noche`,
  };
};
const dakarPrices = (shoulder: number, peak: number): I18n => {
  const [a, b] = [eur(shoulder), eur(peak)];
  return {
    fr: `Période du Dakar (20 au 26 janvier 2027) : ${a.fr} la nuit les 20, 21, 25 et 26 janvier, ${b.fr} la nuit les 22, 23 et 24 janvier.`,
    en: `Dakar week (20–26 January 2027): ${a.en} per night on 20, 21, 25 and 26 January, ${b.en} per night on 22, 23 and 24 January.`,
    es: `Semana del Dakar (20 – 26 de enero de 2027): ${a.es} por noche los días 20, 21, 25 y 26 de enero, ${b.es} por noche los días 22, 23 y 24 de enero.`,
  };
};

const BREAKFAST: I18n = { fr: "Petit-déjeuner", en: "Breakfast", es: "Desayuno" };
const ON_SEASON_MIN: I18n = {
  fr: "Séjour minimum selon la saison : de 3 à 7 nuits (voir les tarifs)",
  en: "Minimum stay by season: 3 to 7 nights (see rates)",
  es: "Estancia mínima según la temporada: de 3 a 7 noches (ver tarifas)",
};

/** The 2026/2027 season calendar (nights). `dakar` is the Dakar-week note on the January row. */
const calendar2026 = (dakar?: I18n): Rates["calendar"] => [
  { dates: { fr: "2 – 30 novembre 2026", en: "2–30 November 2026", es: "2 – 30 de noviembre de 2026" }, season: SEASON.mid },
  { dates: { fr: "1er – 18 décembre 2026", en: "1–18 December 2026", es: "1 – 18 de diciembre de 2026" }, season: SEASON.high },
  { dates: { fr: "19 – 25 décembre 2026", en: "19–25 December 2026", es: "19 – 25 de diciembre de 2026" }, season: SEASON.christmas },
  {
    dates: { fr: "26 décembre 2026 – 3 janvier 2027", en: "26 December 2026 – 3 January 2027", es: "26 de diciembre de 2026 – 3 de enero de 2027" },
    season: SEASON.newYear,
  },
  {
    dates: { fr: "4 janvier – 5 février 2027", en: "4 January – 5 February 2027", es: "4 de enero – 5 de febrero de 2027" },
    season: SEASON.mid,
    ...(dakar ? { note: dakar } : {}),
  },
  {
    dates: { fr: "6 février – 7 mars 2027", en: "6 February – 7 March 2027", es: "6 de febrero – 7 de marzo de 2027" },
    season: SEASON.school,
    note: { fr: "Vacances d’hiver", en: "Winter holidays", es: "Vacaciones de invierno" },
  },
  { dates: { fr: "8 – 26 mars 2027", en: "8–26 March 2027", es: "8 – 26 de marzo de 2027" }, season: SEASON.high },
  {
    dates: { fr: "27 mars – 2 avril 2027", en: "27 March – 2 April 2027", es: "27 de marzo – 2 de abril de 2027" },
    season: SEASON.easter,
    note: { fr: "Pâques le 28 mars", en: "Easter Sunday 28 March", es: "Domingo de Pascua el 28 de marzo" },
  },
  {
    dates: { fr: "3 avril – 2 mai 2027", en: "3 April – 2 May 2027", es: "3 de abril – 2 de mayo de 2027" },
    season: SEASON.school,
    note: { fr: "Vacances de printemps", en: "Spring holidays", es: "Vacaciones de primavera" },
  },
  {
    dates: { fr: "3 mai – 30 juin 2027", en: "3 May – 30 June 2027", es: "3 de mayo – 30 de junio de 2027" },
    season: SEASON.mid,
    note: {
      fr: "Pont de l’Ascension, du 6 au 9 mai : tarif haute saison",
      en: "Ascension weekend, 6–9 May: high-season rate",
      es: "Puente de la Ascensión, del 6 al 9 de mayo: tarifa de temporada alta",
    },
  },
  { dates: { fr: "1er juillet – 31 août 2027", en: "1 July – 31 August 2027", es: "1 de julio – 31 de agosto de 2027" }, season: SEASON.low },
  {
    dates: { fr: "1er septembre – 15 octobre 2027", en: "1 September – 15 October 2027", es: "1 de septiembre – 15 de octubre de 2027" },
    season: SEASON.mid,
  },
];

/** Six seasons in grid order; Christmas and New Year require 7 nights. */
const seasons = (
  low: number,
  mid: number,
  high: number,
  school: number,
  christmas: number,
  newYear: number,
): Rates["seasons"] => [
  { season: SEASON.low, price: low, minNights: 3 },
  { season: SEASON.mid, price: mid, minNights: 3 },
  { season: SEASON.high, price: high, minNights: 4 },
  { season: SEASON.school, price: school, minNights: 4 },
  { season: SEASON.christmas, price: christmas, minNights: 7 },
  { season: SEASON.newYear, price: newYear, minNights: 7 },
];

const RATES_NOTE: I18n = {
  fr: "Prix par nuit, pour la maison entière.",
  en: "Prices per night, for the whole house.",
  es: "Precios por noche, para la casa entera.",
};

const MASSAGE_MAD: I18n = {
  fr: "Massage à la maison : 500 dirhams (MAD) de l’heure, sur réservation",
  en: "Massage at the house: 500 dirhams (MAD) per hour, on booking",
  es: "Masaje en la casa: 500 dírhams (MAD) por hora, con reserva",
};

/* Meal prices of the Casa des Sables grid, also applied to Cocon des Sables. */
const CASA_MEALS: I18n = {
  fr: "Repas préparés par la cuisinière : petit-déjeuner 12 €, déjeuner 22 €, dîner 26 € par personne, à commander la veille",
  en: "Meals cooked by the cook: breakfast €12, lunch €22, dinner €26 per person, to be ordered the day before",
  es: "Comidas preparadas por la cocinera: desayuno 12 €, almuerzo 22 €, cena 26 € por persona, a pedir la víspera",
};

const LINEN_UTILITIES: I18n = {
  fr: "Linge de maison, eau et électricité",
  en: "Household linen, water and electricity",
  es: "Ropa de casa, agua y electricidad",
};

const ALL_ESTATES: Estate[] = [
  {
    slug: "domaine-etoile-des-sables-marrakech",
    destination: "marrakech",
    title: "Domaine Étoile des Sables",
    kind: { fr: "Domaine", en: "Estate", es: "Dominio" },
    tagline: {
      fr: "Une adresse d’exception au cœur de la Palmeraie, à quelques minutes du centre de Marrakech. Trois maisons indépendantes sur un domaine d’environ deux hectares.",
      en: "An exceptional address in the heart of the Palmeraie, a few minutes from the centre of Marrakech. Three independent houses on an estate of about two hectares.",
      es: "Una dirección excepcional en el corazón del Palmeral, a pocos minutos del centro de Marrakech. Tres casas independientes en un dominio de unas dos hectáreas.",
    },
    intro: [
      {
        fr: "Dans la Palmeraie de Marrakech, le domaine Étoile des Sables s’étend sur près de deux hectares d’oliviers, de pelouses et de jardins secs. Il réunit trois maisons : Perle des Sables, Casa des Sables et Cocon des Sables.",
        en: "In the Palmeraie of Marrakech, the Étoile des Sables estate spreads over nearly two hectares of olive trees, lawns and dry gardens. It brings together three houses: Perle des Sables, Casa des Sables and Cocon des Sables.",
        es: "En el Palmeral de Marrakech, el dominio Étoile des Sables se extiende sobre casi dos hectáreas de olivos, césped y jardines secos. Reúne tres casas: Perle des Sables, Casa des Sables y Cocon des Sables.",
      },
      {
        fr: "Chaque maison est indépendante et se loue séparément. Perle des Sables a son propre accès ; Casa des Sables et Cocon des Sables partagent un portail d’entrée.",
        en: "Each house is independent and is rented separately. Perle des Sables has its own access; Casa des Sables and Cocon des Sables share an entrance gate.",
        es: "Cada casa es independiente y se alquila por separado. Perle des Sables tiene su propio acceso; Casa des Sables y Cocon des Sables comparten un portón de entrada.",
      },
      {
        fr: "Parce qu’elles partagent le même domaine, elles peuvent aussi se louer ensemble : une solution idéale pour les familles ou les groupes d’amis qui souhaitent séjourner à proximité les uns des autres, tout en gardant chacun leur intimité.",
        en: "Because they share the same estate, they can also be rented together — ideal for families or groups of friends who want to stay close to one another while each keeping their privacy.",
        es: "Al compartir el mismo dominio, también pueden alquilarse juntas: una opción ideal para familias o grupos de amigos que desean alojarse cerca unos de otros, conservando cada uno su intimidad.",
      },
    ],
    grounds: [
      {
        fr: "Environ 2 hectares de jardins et d’oliveraie",
        en: "About 2 hectares of gardens and olive grove",
        es: "Unas 2 hectáreas de jardines y olivar",
      },
      {
        fr: "Terrain multisport clos : pickleball, basket, mini-foot, volley, partagé par les maisons",
        en: "Enclosed multi-sport court: pickleball, basketball, five-a-side football, volleyball, shared by the houses",
        es: "Pista multideporte cerrada: pickleball, baloncesto, minifútbol, voleibol, compartida por las casas",
      },
      {
        fr: "Trois maisons indépendantes ; Casa et Cocon partagent un portail d’entrée",
        en: "Three independent houses; Casa and Cocon share an entrance gate",
        es: "Tres casas independientes; Casa y Cocon comparten un portón de entrada",
      },
    ],
    // Perle: pool, hammam & massages, gym, staff, Atlas view.
    // Casa: pool, gym, massage room, staff. Cocon: staff.
    highlights: [
      { icon: "pool", label: { fr: "Deux piscines privées", en: "Two private pools", es: "Dos piscinas privadas" } },
      { icon: "spa", label: { fr: "Hammam & salles de massage", en: "Hammam & massage rooms", es: "Hammam y salas de masajes" } },
      { icon: "gym", label: { fr: "Deux salles de sport", en: "Two gyms", es: "Dos gimnasios" } },
      { icon: "court", label: { fr: "Terrain multisport", en: "Multi-sport court", es: "Pista multideporte" } },
      { icon: "staff", label: { fr: "Personnel de maison dans chaque maison", en: "House staff in every house", es: "Personal de servicio en cada casa" } },
      { icon: "view", label: { fr: "Vue sur l’Atlas", en: "Atlas view", es: "Vistas al Atlas" } },
    ],
    feature: {
      title: { fr: "Le terrain multisport", en: "The multi-sport court", es: "La pista multideporte" },
      text: {
        fr: "Sur le domaine, un grand terrain clos et grillagé, partagé par les trois maisons : pickleball, basket, mini-foot, volley, et de quoi improviser tous les matchs en famille ou entre amis.",
        en: "On the estate, a large enclosed, netted court shared by the three houses: pickleball, basketball, five-a-side football, volleyball, and room for any game you care to start with family or friends.",
        es: "En el dominio, una gran pista cerrada y con red, compartida por las tres casas: pickleball, baloncesto, minifútbol, voleibol y espacio para improvisar cualquier partido en familia o entre amigos.",
      },
      photo: 17,
    },
    photoKey: "domaine",
    photoHouses: [
      null,
      null,
      "perle-des-sables-marrakech",
      "cocon-des-sables-marrakech",
      "casa-des-sables-marrakech",
      "perle-des-sables-marrakech",
      "perle-des-sables-marrakech",
      "casa-des-sables-marrakech",
      "cocon-des-sables-marrakech",
      "perle-des-sables-marrakech",
      "perle-des-sables-marrakech",
      "casa-des-sables-marrakech",
      "cocon-des-sables-marrakech",
      "perle-des-sables-marrakech",
      "casa-des-sables-marrakech",
      "casa-des-sables-marrakech",
      null,
      null,
    ],
    hero: 1,
    location: MARRAKECH_PALMERAIE,
    pending: [
      "Terrain multisport mis en avant (section dédiée + pictogramme) : pickleball, basket, mini-foot et volley (confirmés par le propriétaire). Éclairage de nuit ?",
      "Le terrain multisport avec pickleball partagé est confirmé par les fiches Perle et Kasbah ; le terrain de pétanque est propre à Perle des Sables (précisé par le propriétaire).",
      "Palmeraie confirmée par les fiches ; reste la position exacte à afficher sur la carte.",
      "Surface : le cahier des charges indique environ 2 ha pour le domaine, la fiche Perle un « jardin clos d’un hectare et demi » : confirmer les deux chiffres.",
      "Temps de trajet : la fiche Perle indique la Médina à 20-25 min (aéroport 30-35 min), la fiche Kasbah 15 min pour le même domaine : harmoniser.",
      "La photo d’ouverture (pelouse et piscine) et la vue aérienne (photo 2) semblent retouchées : confirmer qu’elles peuvent être publiées.",
    ],
  },
];

/* ------------------------------------------------------------------------ */

const ALL_PROPERTIES: Property[] = [
  /* ---- Marrakech · Domaine Étoile des Sables ---------------------------- */
  {
    slug: "perle-des-sables-marrakech",
    destination: "marrakech",
    estate: "domaine-etoile-des-sables-marrakech",
    title: "Perle des Sables",
    kind: {
      fr: "Domaine Étoile des Sables",
      en: "Étoile des Sables estate",
      es: "Dominio Étoile des Sables",
    },
    locality: { fr: "Marrakech", en: "Marrakech", es: "Marrakech" },
    tagline: {
      fr: "Une villa contemporaine ethnique chic de 1 100 m² face à l’Atlas, une piscine de 25 m et un hammam.",
      en: "A 1,100 m² contemporary ethnic-chic villa facing the Atlas, with a 25-metre pool and a hammam.",
      es: "Una villa contemporánea de estilo étnico chic, de 1.100 m² frente al Atlas, con una piscina de 25 m y hammam.",
    },
    intro: [
      {
        fr: "La grande maison du domaine, dans la Palmeraie : 1 100 m² de lignes contemporaines au style ethnique chic, au milieu d’un jardin clos d’un hectare et demi planté d’oliviers, avec, au loin, les sommets de l’Atlas. L’intérieur est sobre et lumineux — grandes baies vitrées, hauts plafonds, un patio et une cheminée pour les soirées d’hiver.",
        en: "The main house on the estate, in the Palmeraie: 1,100 m² of contemporary lines in an ethnic-chic style, in the middle of a walled garden of one and a half hectares planted with olive trees, with the peaks of the Atlas in the distance. Inside, it is simple and full of light — wide glass doors, high ceilings, a patio and a fireplace for winter evenings.",
        es: "La gran casa del dominio, en el Palmeral: 1.100 m² de líneas contemporáneas de estilo étnico chic, en medio de un jardín cerrado de hectárea y media plantado de olivos, con las cumbres del Atlas a lo lejos. El interior es sobrio y luminoso: grandes ventanales, techos altos, un patio y una chimenea para las noches de invierno.",
      },
      {
        fr: "Six chambres et sept salles de bain ou salles d’eau ; deux des chambres sont dans un pavillon indépendant de l’autre côté de la piscine, La maison accueille jusqu’à quatorze personnes avec les matelas d’appoint. Une piscine de 25 m, un hammam, une salle de massage et une salle de sport complètent la maison.",
        en: "Six bedrooms and seven bathrooms or shower rooms; two of the bedrooms are in a separate pavilion across the pool. The house sleeps up to fourteen guests with the extra mattresses. A 25-metre pool, a hammam, a massage room and a gym complete the house.",
        es: "Seis dormitorios y siete baños o aseos con ducha; dos de los dormitorios están en un pabellón independiente al otro lado de la piscina. La casa acoge hasta catorce personas con los colchones supletorios. Una piscina de 25 m, un hammam, una sala de masajes y un gimnasio completan la casa.",
      },
      {
        fr: "Une maison pensée pour se retrouver à plusieurs, en famille, entre amis ou pour une retraite bien-être. Ménage, cuisine, jardin et gardiennage sont assurés par l’équipe sur place pendant tout le séjour.",
        en: "A house made for gathering — with family, with friends or for a wellness retreat. Cleaning, cooking, gardening and security are looked after by the team on site throughout your stay.",
        es: "Una casa pensada para reunirse, en familia, entre amigos o para un retiro de bienestar. Limpieza, cocina, jardín y vigilancia corren a cargo del equipo in situ durante toda la estancia.",
      },
    ],
    capacity: { bedrooms: 6, bathrooms: 7, guests: 14, area: 1100 },
    highlights: [
      {
        icon: "pool",
        label: { fr: "Piscine de 25 m, chauffée sur demande", en: "25 m pool, heated on request", es: "Piscina de 25 m, climatizada a petición" },
        short: { fr: "Piscine de 25 m", en: "25 m pool", es: "Piscina de 25 m" },
      },
      {
        icon: "spa",
        label: { fr: "Hammam & massages", en: "Hammam & massages", es: "Hammam y masajes" },
        short: { fr: "Hammam", en: "Hammam", es: "Hammam" },
      },
      { icon: "gym", label: { fr: "Salle de sport", en: "Gym", es: "Gimnasio" } },
      { icon: "staff", label: { fr: "Personnel de maison inclus", en: "House staff included", es: "Personal de servicio incluido" } },
      { icon: "view", label: { fr: "Vue sur l’Atlas", en: "Atlas view", es: "Vistas al Atlas" } },
    ],
    amenities: [
      {
        fr: "Piscine de 25 m, chauffée sur demande (en supplément)",
        en: "25-metre pool, heated on request (at extra charge)",
        es: "Piscina de 25 m, climatizada a petición (con suplemento)",
      },
      { fr: "Hammam, sur demande (en supplément), et salle de massage", en: "Hammam, on request (at extra charge), and massage room", es: "Hammam, a petición (con suplemento), y sala de masajes" },
      {
        fr: "Salle de sport vitrée sur les oliviers : tapis de course et appareils de cardio, stations de musculation, bancs, haltères de 5 à 30 kg, sac de frappe",
        en: "Gym with glass walls onto the olive trees: treadmills and cardio machines, weight stations, benches, dumbbells from 5 to 30 kg, punching bag",
        es: "Gimnasio acristalado frente a los olivos: cintas de correr y máquinas de cardio, estaciones de musculación, bancos, mancuernas de 5 a 30 kg, saco de boxeo",
      },
      SHARED_COURT,
      {
        fr: "Grand salon avec cheminée, salle à manger, salle TV, bureau, cuisine équipée",
        en: "Large living room with fireplace, dining room, TV room, study, fitted kitchen",
        es: "Gran salón con chimenea, comedor, sala de televisión, despacho, cocina equipada",
      },
      { fr: "WC invités", en: "Guest WC", es: "Aseo de cortesía" },
      {
        fr: "Patio intérieur, terrasse couverte sur le jardin et nombreuses terrasses",
        en: "Inner patio, covered terrace over the garden and many terraces",
        es: "Patio interior, terraza cubierta sobre el jardín y numerosas terrazas",
      },
      {
        fr: "Jardin clos d’un hectare et demi planté d’oliviers",
        en: "Walled garden of one and a half hectares planted with olive trees",
        es: "Jardín cerrado de hectárea y media plantado de olivos",
      },
      {
        fr: "Tennis de table",
        en: "Table tennis",
        es: "Ping-pong",
      },
      { fr: "Terrain de pétanque", en: "Pétanque court", es: "Pista de petanca" },
      {
        fr: "Climatisation réversible, chauffage au sol, cheminées",
        en: "Reversible air conditioning, underfloor heating, fireplaces",
        es: "Aire acondicionado reversible, suelo radiante, chimeneas",
      },
      {
        fr: "Wi-Fi fibre et espace de travail, télévision par satellite",
        en: "Fibre Wi-Fi and workspace, satellite TV",
        es: "Wi-Fi de fibra y espacio de trabajo, televisión por satélite",
      },
      { fr: "Lave-linge, sèche-linge", en: "Washing machine, tumble dryer", es: "Lavadora, secadora" },
      { fr: "Coffre-fort et sèche-cheveux dans les chambres", en: "Safe and hair dryer in the bedrooms", es: "Caja fuerte y secador en los dormitorios" },
      { fr: "Parking gratuit sur place", en: "Free parking on site", es: "Aparcamiento gratuito en la casa" },
      { fr: "Maison non-fumeur", en: "Non-smoking house", es: "Casa para no fumadores" },
    ],
    included: [
      {
        fr: "Personnel de maison : entretien, cuisinière, jardinier, gardien",
        en: "House staff: housekeeping, cook, gardener, caretaker",
        es: "Personal de servicio: limpieza, cocinera, jardinero, guarda",
      },
      COOK,
      {
        fr: "Les courses s’organisent avec le personnel ; nourriture et boissons restent à votre charge",
        en: "Grocery shopping is arranged with the staff; food and drinks are at your expense",
        es: "La compra se organiza con el personal; la comida y la bebida corren a su cargo",
      },
      BREAKFAST,
      { fr: "Linge de maison, serviettes de bain et de piscine", en: "Bed linen, bath and pool towels", es: "Ropa de cama, toallas de baño y de piscina" },
      { fr: "Eau et électricité", en: "Water and electricity", es: "Agua y electricidad" },
      { fr: "Produits d’accueil (shampoing, gel douche, savon)", en: "Toiletries (shampoo, shower gel, soap)", es: "Artículos de aseo (champú, gel, jabón)" },
      { fr: "Lit bébé jusqu’à 3 ans", en: "Baby cot up to 3 years old", es: "Cuna hasta 3 años" },
    ],
    extras: [
      {
        fr: "Chauffage de la piscine : 100 € par jour d’utilisation, plus 2 à 3 jours de préchauffe obligatoires (selon la saison), facturés 100 € par jour",
        en: "Pool heating: €100 per day of use, plus 2 to 3 compulsory pre-heating days (depending on the season), charged at €100 per day",
        es: "Climatización de la piscina: 100 € por día de uso, más 2 a 3 días obligatorios de precalentamiento (según la temporada), facturados a 100 € por día",
      },
      {
        fr: "Hammam : 50 € par jour d’utilisation, plus 1 jour de préchauffe obligatoire, facturé 50 €",
        en: "Hammam: €50 per day of use, plus 1 compulsory pre-heating day, charged at €50",
        es: "Hammam: 50 € por día de uso, más 1 día obligatorio de precalentamiento, facturado a 50 €",
      },
      {
        fr: "Repas préparés par la cuisinière : déjeuner 30 €, dîner 40 € par personne ; menu unique pour le groupe, à communiquer 24 h à l’avance",
        en: "Meals cooked by the cook: lunch €30, dinner €40 per person; one menu for the whole group, to be chosen 24 hours ahead",
        es: "Comidas preparadas por la cocinera: almuerzo 30 €, cena 40 € por persona; menú único para el grupo, a indicar con 24 h de antelación",
      },
      {
        fr: "Au-delà de 12 personnes (14 au maximum, avec matelas d’appoint) : 300 € par semaine",
        en: "Over 12 guests (14 maximum, with extra mattresses): €300 per week",
        es: "Más de 12 personas (14 como máximo, con colchones supletorios): 300 € por semana",
      },
      MASSAGE_MAD,
      {
        fr: "Chauffeur ou taxi pendant le séjour, sur demande auprès de l’équipe",
        en: "Driver or taxi during your stay, on request from the team",
        es: "Chófer o taxi durante la estancia, a petición del equipo",
      },
    ],
    conditions: [
      ON_SEASON_MIN,
      { fr: "Réduction de 10 % pour un séjour d’une semaine", en: "10% off for a one-week stay", es: "10 % de descuento por una estancia de una semana" },
      { fr: "Caution de 3 000 €, restituée en fin de séjour", en: "€3,000 deposit, returned at the end of the stay", es: "Fianza de 3.000 €, devuelta al final de la estancia" },
      {
        fr: "Acompte de 30 % à la réservation, non remboursable en cas d’annulation",
        en: "30% down payment on booking, non-refundable on cancellation",
        es: "Anticipo del 30 % al reservar, no reembolsable en caso de cancelación",
      },
      { fr: "Solde 4 semaines avant l’arrivée", en: "Balance due 4 weeks before arrival", es: "Saldo 4 semanas antes de la llegada" },
      {
        fr: "Les services en supplément sont à réserver avant le séjour, pour garantir la disponibilité de l’équipe",
        en: "Extra services should be booked before your stay, so the team can be available",
        es: "Los servicios con suplemento se reservan antes de la estancia, para garantizar la disponibilidad del equipo",
      },
      {
        fr: "Certaines pièces sont réservées à l’usage des propriétaires et restent fermées",
        en: "Some rooms are kept for the owners’ use and remain locked",
        es: "Algunas estancias están reservadas para uso de los propietarios y permanecen cerradas",
      },
      NO_EVENTS,
      NO_PETS,
    ],
    more: [
      {
        heading: { fr: "Couchages", en: "Sleeping arrangements", es: "Camas" },
        items: [
          {
            fr: "Maison principale — 3 chambres doubles avec salle de bain ou salle d’eau privative : 2 lits 90 × 200, 1 lit 160 × 200, 1 lit 180 × 200",
            en: "Main house — 3 double bedrooms with private bathroom or shower room: 2 beds 90 × 200 cm, 1 bed 160 × 200 cm, 1 bed 180 × 200 cm",
            es: "Casa principal — 3 dormitorios dobles con baño privado: 2 camas de 90 × 200, 1 cama de 160 × 200, 1 cama de 180 × 200",
          },
          {
            fr: "Maison principale, à l’étage — la suite parentale avec salle de bain privative : lit 180 × 200",
            en: "Main house, upstairs — the master suite with private bathroom: bed 180 × 200 cm",
            es: "Casa principal, planta superior — la suite principal con baño privado: cama de 180 × 200",
          },
          {
            fr: "Pavillon indépendant, de l’autre côté de la piscine — 2 chambres avec salle d’eau privative : lits 180 × 200",
            en: "Separate pavilion, across the pool — 2 bedrooms with private shower rooms: beds 180 × 200 cm",
            es: "Pabellón independiente, al otro lado de la piscina — 2 dormitorios con baño privado: camas de 180 × 200",
          },
        ],
      },
    ],
    rates: {
      period: "2026/2027",
      seasons: seasons(1800, 2100, 2500, 2500, 3000, 3000),
      calendar: calendar2026(dakarPricesNote(3276, 3690)),
      notes: [
        RATES_NOTE,
        {
          fr: "Pâques : 3 000 € la nuit, sur la base d’une semaine.",
          en: "Easter: €3,000 per night, based on a one-week stay.",
          es: "Semana Santa: 3.000 € por noche, sobre la base de una semana.",
        },
        dakarPrices(3276, 3690),
      ],
    },
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [31, 32] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [33, 34] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [35] },
      { name: { fr: "Chambre 4", en: "Bedroom 4", es: "Dormitorio 4" }, photos: [37] },
      { name: { fr: "Chambre 5", en: "Bedroom 5", es: "Dormitorio 5" }, photos: [38] },
      { name: { fr: "Chambre 6", en: "Bedroom 6", es: "Dormitorio 6" }, photos: [39] },
    ],
    location: {
      ...MARRAKECH_PALMERAIE,
      access: {
        fr: "Médina à 20-25 minutes · aéroport à 30-35 minutes",
        en: "Medina 20–25 minutes away · airport 30–35 minutes",
        es: "Medina a 20-25 minutos · aeropuerto a 30-35 minutos",
      },
    },
    photoKey: "perle",
    hero: 1,
    pending: [
      "Mis à jour d’après la fiche « Perle des Sables – Générale » : 14 voyageurs avec matelas d’appoint (l’ancien site indiquait 15). Confirmer le supplément de 300 €/semaine au-delà de 12 personnes, repris de l’ancien site.",
      "La fiche indique six chambres « avec lit king size » ; l’ancien site détaillait 2 lits 90 × 200 et 1 lit 160 × 200 dans la maison principale (rubrique « Couchages ») : confirmer la literie.",
      "Salle de sport : la fiche n’en dit pas plus ; l’équipement listé (cardio, musculation, haltères 5-30 kg, sac de frappe) est décrit d’après les photos 52-53 — à confirmer.",
      "La piscine intérieure a été supprimée (une salle de sport la remplace) : retirée du site. La vue sur l’Atlas, reprise de l’ancien site, reste à confirmer.",
      "Tarifs, suppléments (chauffage piscine, hammam, massages, repas), réduction semaine et conditions mis à jour d’après la « Grille tarifaire 2026-2027 v2 ». Le supplément de 300 €/semaine au-delà de 12 personnes ne figure pas dans la grille : le garder ?",
      "Arrivée et départ : heures non indiquées dans la grille (Casa 16h-11h, Inaïa 15h-11h).",
      "Photos des chambres attribuées d’après les fichiers « chambre 1 - 1 » à « chambre 6 » envoyés le 30/10 (2 photos pour les chambres 1 et 2, 1 pour les chambres 3 à 6 ; la 2e photo de la chambre 3 a été retirée). Seules ces photos sont utilisées pour les chambres.",
      "Les photos « fire1/2/3 » (cheminée retouchée) n’ont pas été publiées : à confirmer.",
    ],
  },
  {
    slug: "casa-des-sables-marrakech",
    destination: "marrakech",
    estate: "domaine-etoile-des-sables-marrakech",
    title: "Casa des Sables",
    kind: {
      fr: "Domaine Étoile des Sables",
      en: "Étoile des Sables estate",
      es: "Dominio Étoile des Sables",
    },
    locality: { fr: "Marrakech", en: "Marrakech", es: "Marrakech" },
    tagline: {
      fr: "Une maison de terre et de lumière, au cœur de la Palmeraie.",
      en: "A house of earth and light, in the heart of the Palmeraie.",
      es: "Una casa de tierra y de luz, en el corazón del Palmeral.",
    },
    intro: [
      {
        fr: "Sous les palmiers de la Palmeraie, Casa des Sables est une maison faite pour ralentir. Pisé, tadelakt, lin et bois brut : les matières sont naturelles, la lumière est douce, et la maison s’ouvre largement sur la piscine et sur un jardin de cactus et d’herbes folles.",
        en: "Beneath the palm trees of the Palmeraie, Casa des Sables is a house made for slowing down. Rammed earth, tadelakt, linen and raw wood: the materials are natural, the light is soft, and the house opens wide onto the pool and a garden of cacti and wild grasses.",
        es: "Bajo las palmeras del Palmeral, Casa des Sables es una casa hecha para bajar el ritmo. Tapial, tadelakt, lino y madera en bruto: los materiales son naturales, la luz es suave, y la casa se abre ampliamente a la piscina y a un jardín de cactus y hierbas silvestres.",
      },
      {
        fr: "Quatre chambres avec lit king size, trois salles de bain et un WC invités accueillent huit personnes. Un grand salon ouvert sur le jardin, une salle à manger, un bureau, une cuisine équipée et une terrasse ombragée pour les repas dehors ; la maison a aussi sa salle de sport et sa salle de massage.",
        en: "Four bedrooms with king-size beds, three bathrooms and a guest WC sleep eight. A large living room opening onto the garden, a dining room, a study, a fitted kitchen and a shaded terrace for meals outdoors; the house also has its own gym and massage room.",
        es: "Cuatro dormitorios con cama king size, tres baños y un aseo de cortesía acogen a ocho personas. Un gran salón abierto al jardín, un comedor, un despacho, una cocina equipada y una terraza a la sombra para comer fuera; la casa cuenta también con gimnasio y sala de masajes.",
      },
      {
        fr: "On y vient pour se reposer, bouger un peu, manger dehors à l’ombre et profiter du calme de la campagne, à quinze minutes seulement de l’animation de la Médina.",
        en: "Come here to rest, move a little, eat outside in the shade and enjoy the quiet of the countryside, only fifteen minutes from the bustle of the Medina.",
        es: "Se viene aquí a descansar, moverse un poco, comer fuera a la sombra y disfrutar de la calma del campo, a solo quince minutos del bullicio de la Medina.",
      },
    ],
    capacity: { bedrooms: 4, bathrooms: 3, guests: 8 },
    highlights: [
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
      { icon: "gym", label: { fr: "Salle de sport", en: "Gym", es: "Gimnasio" } },
      { icon: "spa", label: { fr: "Salle de massage", en: "Massage room", es: "Sala de masajes" } },
      { icon: "staff", label: { fr: "Personnel de maison inclus", en: "House staff included", es: "Personal de servicio incluido" } },
    ],
    amenities: [
      {
        fr: "Piscine privée et transats, chauffée sur demande (en supplément)",
        en: "Private pool and sun loungers, heated on request (at extra charge)",
        es: "Piscina privada y tumbonas, climatizada a petición (con suplemento)",
      },
      { fr: "Salon d’été et salle à manger sous pergola", en: "Covered summer lounge and outdoor dining", es: "Salón de verano y comedor bajo pérgola" },
      { fr: "Grand salon ouvert sur le jardin, salle à manger, bureau", en: "Large living room opening onto the garden, dining room, study", es: "Gran salón abierto al jardín, comedor, despacho" },
      { fr: "Cuisine équipée", en: "Fitted kitchen", es: "Cocina equipada" },
      { fr: "Terrasse ombragée pour les repas", en: "Shaded terrace for meals", es: "Terraza a la sombra para comer" },
      { fr: "WC invités", en: "Guest WC", es: "Aseo de cortesía" },
      { fr: "Salle de sport", en: "Gym", es: "Gimnasio" },
      { fr: "Salle de massage", en: "Massage room", es: "Sala de masajes" },
      SHARED_COURT,
      { fr: "Climatisation et chauffage", en: "Air conditioning and heating", es: "Aire acondicionado y calefacción" },
      { fr: "Wi-Fi et espace de travail", en: "Wi-Fi and workspace", es: "Wi-Fi y espacio de trabajo" },
      { fr: "Parking gratuit sur place", en: "Free parking on site", es: "Aparcamiento gratuito en la casa" },
      { fr: "Portail d’entrée commun avec Cocon des Sables", en: "Entrance gate shared with Cocon des Sables", es: "Portón de entrada compartido con Cocon des Sables" },
    ],
    included: [STAFF, COOK, HOUSEKEEPING, LINEN_UTILITIES],
    extras: [
      {
        fr: "Chauffage de la piscine : 50 € par jour d’utilisation, plus 2 à 3 jours de préchauffe obligatoires (selon la saison), facturés 50 € par jour",
        en: "Pool heating: €50 per day of use, plus 2 to 3 compulsory pre-heating days (depending on the season), charged at €50 per day",
        es: "Climatización de la piscina: 50 € por día de uso, más 2 a 3 días obligatorios de precalentamiento (según la temporada), facturados a 50 € por día",
      },
      CASA_MEALS,
      MASSAGE_MAD,
    ],
    conditions: [
      ON_SEASON_MIN,
      { fr: "Caution de 2 000 €", en: "€2,000 deposit", es: "Fianza de 2.000 €" },
      { fr: "Arrivée à partir de 16 h, départ avant 11 h", en: "Check-in from 4 pm, check-out by 11 am", es: "Llegada a partir de las 16:00, salida antes de las 11:00" },
      NO_EVENTS,
      NO_PETS,
    ],
    rates: {
      period: "2026/2027",
      seasons: seasons(500, 600, 800, 800, 900, 1000),
      calendar: calendar2026(dakarPricesNote(897, 936)),
      notes: [
        RATES_NOTE,
        {
          fr: "Pâques : tarif des vacances scolaires (800 € la nuit).",
          en: "Easter: school-holiday rate (€800 per night).",
          es: "Semana Santa: tarifa de vacaciones escolares (800 € por noche).",
        },
        dakarPrices(897, 936),
      ],
    },
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, detail: KING_BED, photos: [15] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, detail: KING_BED, photos: [16] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, detail: KING_BED, photos: [17, 18, 20] },
      { name: { fr: "Chambre 4", en: "Bedroom 4", es: "Dormitorio 4" }, detail: KING_BED, photos: [19] },
    ],
    location: {
      ...MARRAKECH_PALMERAIE,
      access: { fr: "Médina à 15 minutes", en: "Medina 15 minutes away", es: "Medina a 15 minutos" },
    },
    photoKey: "casa",
    hero: 1,
    pending: [
      "La fiche du propriétaire et les photos nomment cette maison « Kasbah des Sables », le cahier des charges « Casa des Sables » : quel nom garder ?",
      "Mis à jour d’après la fiche « Kasbah des Sables – Générale » : 4 chambres, 3 salles de bain + WC invités, 8 voyageurs.",
      "Coin bar retiré de la cuisine (comme pour Villa Inaïa) : confirmer qu’il n’y en a pas.",
      "Photos de chambres regroupées en 4 chambres (les photos 17, 18 et 20 semblent montrer la même chambre) : confirmer.",
      "Surface de la maison.",
      "Tarifs, suppléments et conditions mis à jour d’après la « Grille tarifaire 2026-2027 v2 ». Acompte et solde (Perle : 30 % puis solde à 4 semaines) : mêmes conditions ?",
      "Transfert aéroport, courses : inclus ou non ?",
      "Avis clients authentiques pour cette maison.",
    ],
  },
  {
    slug: "cocon-des-sables-marrakech",
    destination: "marrakech",
    estate: "domaine-etoile-des-sables-marrakech",
    title: "Cocon des Sables",
    kind: {
      fr: "Domaine Étoile des Sables",
      en: "Étoile des Sables estate",
      es: "Dominio Étoile des Sables",
    },
    locality: { fr: "Marrakech", en: "Marrakech", es: "Marrakech" },
    tagline: {
      fr: "Une maison de plain-pied, intime et lumineuse, au milieu des herbes du désert.",
      en: "An intimate, light-filled single-storey house among desert grasses.",
      es: "Una casa de una sola planta, íntima y luminosa, entre hierbas del desierto.",
    },
    intro: [
      {
        fr: "Plus petite et plus secrète, Cocon des Sables est la troisième maison du domaine Étoile des Sables : une maison de plain-pied d’environ 50 m², aux murs couleur sable, posée dans un jardin de graminées et d’oliviers. Elle accueille deux à quatre personnes, avec une chambre, une salle d’eau et un salon avec cuisine et canapé-lit deux places.",
        en: "Smaller and more secluded, Cocon des Sables is the third house on the Étoile des Sables estate: a single-storey, sand-coloured house of about 50 m², set in a garden of grasses and olive trees. It sleeps two to four, with one bedroom, a shower room and a living room with a kitchen and a double sofa bed.",
        es: "Más pequeña y recogida, Cocon des Sables es la tercera casa del dominio Étoile des Sables: una casa de una sola planta de unos 50 m², de muros color arena, en un jardín de gramíneas y olivos. Acoge de dos a cuatro personas, con un dormitorio, un baño con ducha y un salón con cocina y sofá cama de dos plazas.",
      },
      {
        fr: "De grandes baies vitrées ouvrent le séjour sur une terrasse abritée par une voile d’ombrage. Indépendante, avec un portail d’entrée commun avec Casa des Sables, la maison se loue seule ou avec Perle des Sables et Casa des Sables.",
        en: "Wide glass doors open the living room onto a terrace sheltered by a shade sail. Independent, sharing an entrance gate with Casa des Sables, the house can be rented on its own or together with Perle des Sables and Casa des Sables.",
        es: "Grandes ventanales abren el salón a una terraza protegida por una vela de sombra. Independiente, con un portón de entrada compartido con Casa des Sables, la casa se alquila sola o junto con Perle des Sables y Casa des Sables.",
      },
    ],
    capacity: { bedrooms: 1, bathrooms: 1, guests: 4, area: 50 },
    highlights: [
      { icon: "staff", label: { fr: "Personnel de maison inclus", en: "House staff included", es: "Personal de servicio incluido" } },
    ],
    amenities: [
      { fr: "Maison de plain-pied d’environ 50 m²", en: "Single-storey house of about 50 m²", es: "Casa de una sola planta de unos 50 m²" },
      {
        fr: "Salon avec cuisine et canapé-lit deux places",
        en: "Living room with kitchen and a double sofa bed",
        es: "Salón con cocina y sofá cama de dos plazas",
      },
      { fr: "Terrasse ombragée par une voile", en: "Terrace shaded by a sail", es: "Terraza con vela de sombra" },
      { fr: "Jardin de graminées et d’oliviers", en: "Garden of grasses and olive trees", es: "Jardín de gramíneas y olivos" },
      { fr: "Chambre avec salle d’eau", en: "Bedroom with shower room", es: "Dormitorio con baño" },
      { fr: "Bureau face aux oliviers", en: "Desk facing the olive trees", es: "Escritorio frente a los olivos" },
      { fr: "Portail d’entrée commun avec Casa des Sables", en: "Entrance gate shared with Casa des Sables", es: "Portón de entrada compartido con Casa des Sables" },
    ],
    included: [STAFF, COOK],
    extras: [CASA_MEALS],
    conditions: [],
    bedrooms: [
      { name: { fr: "Chambre", en: "Bedroom", es: "Dormitorio" }, photos: [8] },
    ],
    location: MARRAKECH_PALMERAIE,
    photoKey: "cocon",
    hero: 1,
    pending: [
      "Mis à jour d’après le message du propriétaire : 2 à 4 personnes, environ 50 m², 1 chambre, 1 salle d’eau, salon avec cuisine et canapé-lit 2 places. Taille du lit de la chambre ?",
      "Piscine : la maison a-t-elle la sienne, ou accès à celle d’une autre maison du domaine ?",
      "Personnel de maison inclus (confirmé par le propriétaire). Cuisinière et prix des repas repris de Casa des Sables (petit-déjeuner 12 €, déjeuner 22 €, dîner 26 €), à la demande du propriétaire. Autres services en supplément ?",
      "Cocon des Sables n’apparaît pas dans la « Grille tarifaire 2026-2027 v2 » : tarifs à fournir.",
      ESTATE_CONDITIONS_PENDING,
      "Avis clients authentiques pour cette maison.",
    ],
  },
  /* ---- Marrakech · Villa Inaïa ----------------------------------------- */
  {
    slug: "villa-inaia-marrakech",
    destination: "marrakech",
    title: "Villa Inaïa",
    kind: { fr: "Propriété indépendante", en: "Independent property", es: "Propiedad independiente" },
    locality: { fr: "Golf d’Amelkis, Marrakech", en: "Amelkis golf, Marrakech", es: "Golf de Amelkis, Marrakech" },
    tagline: {
      fr: "Une villa contemporaine au style méditerranéen chic, à deux pas du golf d’Amelkis.",
      en: "A contemporary villa in a chic Mediterranean style, a stone’s throw from the Amelkis golf course.",
      es: "Una villa contemporánea de estilo mediterráneo chic, a dos pasos del golf de Amelkis.",
    },
    intro: [
      {
        fr: "Indépendante du domaine Étoile des Sables, Villa Inaïa est une villa contemporaine au style méditerranéen chic, faite de pierre, de bois et de lumière. Les grands volumes s’ouvrent sur un jardin d’oliviers, d’agaves et de cactus, avec une longue piscine et une pergola pour vivre dehors du matin au soir.",
        en: "Separate from the Étoile des Sables estate, Villa Inaïa is a contemporary villa in a chic Mediterranean style, made of stone, wood and light. Its generous spaces open onto a garden of olive trees, agaves and cacti, with a long pool and a pergola for living outdoors from morning to night.",
        es: "Independiente del dominio Étoile des Sables, Villa Inaïa es una villa contemporánea de estilo mediterráneo chic, hecha de piedra, madera y luz. Sus amplios volúmenes se abren a un jardín de olivos, agaves y cactus, con una larga piscina y una pérgola para vivir fuera de la mañana a la noche.",
      },
      {
        fr: "Cinq suites avec lit king size et salle de bain accueillent dix personnes. La suite principale a une baignoire îlot face à la vue, et une suite à l’étage a sa propre terrasse. Un grand salon avec cheminée, un patio intérieur planté, une salle à manger pour dix et une cuisine équipée complètent la maison.",
        en: "Five suites with king-size beds and private bathrooms sleep ten. The master suite has a freestanding bathtub facing the view, and one suite upstairs has its own terrace. A large living room with fireplace, a planted inner patio, a dining room for ten and a fitted kitchen complete the house.",
        es: "Cinco suites con cama king size y baño propio acogen a diez personas. La suite principal tiene una bañera exenta frente a las vistas, y una suite en la planta superior tiene su propia terraza. Un gran salón con chimenea, un patio interior ajardinado, un comedor para diez y una cocina equipada completan la casa.",
      },
      {
        fr: "La villa se trouve dans un quartier résidentiel calme, juste à côté d’Amelkis et de son golf, à quinze minutes de la Médina.",
        en: "The villa stands in a quiet residential area, right next to Amelkis and its golf course, fifteen minutes from the Medina.",
        es: "La villa se encuentra en un barrio residencial tranquilo, justo al lado de Amelkis y su golf, a quince minutos de la Medina.",
      },
    ],
    capacity: { bedrooms: 5, bathrooms: 5, guests: 10 },
    highlights: [
      { icon: "golf", label: { fr: "Proche du golf d’Amelkis", en: "Next to Amelkis golf", es: "Junto al golf de Amelkis" } },
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
      { icon: "staff", label: { fr: "Personnel de maison inclus", en: "House staff included", es: "Personal de servicio incluido" } },
    ],
    amenities: [
      {
        fr: "Longue piscine privée, chauffée sur demande (en supplément)",
        en: "Long private pool, heated on request (at extra charge)",
        es: "Larga piscina privada, climatizada a petición (con suplemento)",
      },
      { fr: "Jardin d’oliviers, d’agaves et de cactus", en: "Garden of olive trees, agaves and cacti", es: "Jardín de olivos, agaves y cactus" },
      { fr: "Salon extérieur et grande table sous pergola", en: "Outdoor lounge and large table under a pergola", es: "Salón exterior y gran mesa bajo pérgola" },
      { fr: "Terrasses à l’étage avec vue dégagée", en: "Upstairs terraces with open views", es: "Terrazas en la planta superior con vistas despejadas" },
      { fr: "Grand salon avec cheminée et patio intérieur planté", en: "Large living room with fireplace and planted inner patio", es: "Gran salón con chimenea y patio interior ajardinado" },
      { fr: "Salle à manger pour dix, cuisine équipée", en: "Dining room for ten, fitted kitchen", es: "Comedor para diez, cocina equipada" },
      { fr: "Suite principale avec baignoire îlot", en: "Master suite with freestanding bathtub", es: "Suite principal con bañera exenta" },
      { fr: "Climatisation dans toute la villa", en: "Air conditioning throughout", es: "Aire acondicionado en toda la villa" },
      { fr: "Wi-Fi fibre", en: "Fibre Wi-Fi", es: "Wi-Fi de fibra" },
      { fr: "Parking privé sur place", en: "Private parking on site", es: "Aparcamiento privado en la villa" },
    ],
    included: [STAFF, COOK, BREAKFAST, HOUSEKEEPING],
    extras: [
      {
        fr: "Chauffage de la piscine, de novembre à mars : 50 € par jour d’utilisation, plus 3 jours de préchauffe obligatoires, facturés 50 € par jour",
        en: "Pool heating, November to March: €50 per day of use, plus 3 compulsory pre-heating days, charged at €50 per day",
        es: "Climatización de la piscina, de noviembre a marzo: 50 € por día de uso, más 3 días obligatorios de precalentamiento, facturados a 50 € por día",
      },
      {
        fr: "Repas préparés par la cuisinière, sur demande : déjeuner 30 €, dîner 35 € par personne, moitié prix pour les enfants de moins de 10 ans ; menu unique pour le groupe, à commander 24 h à l’avance",
        en: "Meals cooked by the cook, on request: lunch €30, dinner €35 per person, half price for children under 10; one menu for the whole group, to be ordered 24 hours ahead",
        es: "Comidas preparadas por la cocinera, a petición: almuerzo 30 €, cena 35 € por persona, mitad de precio para niños menores de 10 años; menú único para el grupo, a pedir con 24 h de antelación",
      },
    ],
    conditions: [
      ON_SEASON_MIN,
      { fr: "Caution de 3 000 €", en: "€3,000 deposit", es: "Fianza de 3.000 €" },
      { fr: "Arrivée à partir de 15 h, départ avant 11 h", en: "Check-in from 3 pm, check-out by 11 am", es: "Llegada a partir de las 15:00, salida antes de las 11:00" },
      {
        fr: "Arrivée anticipée en matinée : 50 % du prix d’une nuit",
        en: "Early morning check-in: 50% of one night’s rate",
        es: "Llegada anticipada por la mañana: 50 % del precio de una noche",
      },
      NO_EVENTS,
      NO_PETS,
    ],
    rates: {
      period: "2026/2027",
      seasons: seasons(600, 750, 900, 980, 1000, 1300),
      calendar: calendar2026(dakarNote(30)),
      notes: [
        RATES_NOTE,
        {
          fr: "Pâques : tarif des vacances scolaires (980 € la nuit).",
          en: "Easter: school-holiday rate (€980 per night).",
          es: "Semana Santa: tarifa de vacaciones escolares (980 € por noche).",
        },
        dakarSurcharge(30),
      ],
    },
    bedrooms: [
      { name: { fr: "Suite 1", en: "Suite 1", es: "Suite 1" }, detail: KING_BED, photos: [17] },
      { name: { fr: "Suite 2", en: "Suite 2", es: "Suite 2" }, detail: KING_BED, photos: [18] },
      { name: { fr: "Suite 3", en: "Suite 3", es: "Suite 3" }, detail: KING_BED, photos: [19] },
      { name: { fr: "Suite 4", en: "Suite 4", es: "Suite 4" }, detail: KING_BED, photos: [20] },
      { name: { fr: "Suite 5", en: "Suite 5", es: "Suite 5" }, detail: KING_BED, photos: [21] },
    ],
    location: {
      label: {
        fr: "Près du golf d’Amelkis — Marrakech, Maroc",
        en: "Near Amelkis golf — Marrakech, Morocco",
        es: "Cerca del golf de Amelkis — Marrakech, Marruecos",
      },
      lat: 31.585,
      lng: -7.94,
      zoom: 12,
      access: { fr: "Médina à 15 minutes", en: "Medina 15 minutes away", es: "Medina a 15 minutos" },
    },
    photoKey: "inaia",
    hero: 1,
    pending: [
      "Mis à jour d’après la fiche « Inaïa – Générale » : 5 suites, 5 salles de bain, 10 voyageurs.",
      "Indiquer quelle photo montre la suite principale (baignoire îlot, photo 28) et la suite avec terrasse (photo 29) pour les nommer.",
      "Surface de la villa.",
      "Tarifs, suppléments et conditions mis à jour d’après la « Grille tarifaire 2026-2027 v2 » (petit-déjeuner inclus). Linge de maison inclus ? Acompte et solde ?",
      "Transfert aéroport, courses : inclus ou non ?",
      "Position exacte à afficher sur la carte.",
      "Avis clients authentiques pour cette villa.",
    ],
  },

  /* ---- Megève ----------------------------------------------------------- */
  {
    slug: "chalet-etoile-des-neiges-megeve",
    destination: "megeve",
    title: "Étoile des Neiges",
    kind: { fr: "Chalet", en: "Chalet", es: "Chalet" },
    locality: { fr: "Demi-Quartier, Megève", en: "Demi-Quartier, Megève", es: "Demi-Quartier, Megève" },
    tagline: {
      fr: "Un chalet en vieux bois avec vue sur le Mont-Blanc.",
      en: "An old-timber chalet with a view of Mont Blanc.",
      es: "Un chalet de madera antigua con vistas al Mont Blanc.",
    },
    intro: [
      {
        fr: "Un authentique chalet de charme en vieux bois de 200 m², à Demi-Quartier, à 4 km du centre de Megève et à 1,5 km des remontées mécaniques de la Princesse.",
        en: "A genuine, characterful 200 m² chalet built of old timber, in Demi-Quartier, 4 km from the centre of Megève and 1.5 km from the Princesse ski lifts.",
        es: "Un auténtico chalet con encanto de madera antigua, de 200 m², en Demi-Quartier, a 4 km del centro de Megève y a 1,5 km de los remontes de la Princesse.",
      },
      {
        fr: "Quatre chambres pour dix personnes, un sauna, une cheminée et une vue magnifique sur le Mont-Blanc, dans un quartier résidentiel très calme.",
        en: "Four bedrooms for ten guests, a sauna, a fireplace and a magnificent view of Mont Blanc, in a very quiet residential area.",
        es: "Cuatro dormitorios para diez personas, sauna, chimenea y una vista magnífica al Mont Blanc, en una zona residencial muy tranquila.",
      },
    ],
    capacity: { bedrooms: 4, bathrooms: 3, guests: 10, area: 200 },
    highlights: [
      { icon: "sauna", label: { fr: "Sauna", en: "Sauna", es: "Sauna" } },
      { icon: "view", label: { fr: "Vue Mont-Blanc", en: "Mont Blanc view", es: "Vistas al Mont Blanc" } },
    ],
    amenities: [
      {
        fr: "4 chambres, 2 salles de bain, 1 salle d’eau et une salle d’eau d’appoint",
        en: "4 bedrooms, 2 bathrooms, 1 shower room and an extra washroom",
        es: "4 dormitorios, 2 baños, 1 baño con ducha y un aseo adicional",
      },
      { fr: "Séjour avec cheminée", en: "Living room with fireplace", es: "Salón con chimenea" },
      { fr: "Salle à manger de 10 places", en: "Dining room seating 10", es: "Comedor para 10 personas" },
      {
        fr: "Cuisine ouverte entièrement équipée (plaques, lave-vaisselle, cafetière, micro-ondes…)",
        en: "Fully fitted open kitchen (hob, dishwasher, coffee machine, microwave…)",
        es: "Cocina abierta totalmente equipada (placas, lavavajillas, cafetera, microondas…)",
      },
      { fr: "Sauna", en: "Sauna", es: "Sauna" },
      { fr: "Terrasse avec parasols, jardin", en: "Terrace with parasols, garden", es: "Terraza con sombrillas, jardín" },
      { fr: "Buanderie avec lave-linge et sèche-linge", en: "Laundry room with washing machine and dryer", es: "Lavadero con lavadora y secadora" },
      { fr: "Chauffage au sol et radiateurs", en: "Underfloor heating and radiators", es: "Suelo radiante y radiadores" },
      { fr: "Wi-Fi, télévision, lecteur DVD, chaîne hi-fi", en: "Wi-Fi, TV, DVD player, hi-fi", es: "Wi-Fi, televisión, reproductor de DVD, equipo de música" },
      { fr: "Parking privatif", en: "Private parking", es: "Aparcamiento privado" },
      { fr: "Pistes à 1,5 km, accès facile au village", en: "Slopes 1.5 km away, easy access to the village", es: "Pistas a 1,5 km, fácil acceso al pueblo" },
      { fr: "Chalet non-fumeur", en: "Non-smoking chalet", es: "Chalet para no fumadores" },
    ],
    included: [
      { fr: "Ménage de fin de séjour", en: "End-of-stay cleaning", es: "Limpieza de fin de estancia" },
      { fr: "Service de conciergerie Boutiq Chalet", en: "Boutiq Chalet concierge service", es: "Servicio de conserjería de Boutiq Chalet" },
    ],
    extras: [],
    conditions: [
      { fr: "Séjour de 7 nuits minimum", en: "7-night minimum stay", es: "Estancia mínima de 7 noches" },
      { fr: "Caution de 2 000 €", en: "€2,000 deposit", es: "Fianza de 2.000 €" },
      {
        fr: "Acompte de 30 % à la réservation, non remboursable en cas d’annulation",
        en: "30% down payment on booking, non-refundable on cancellation",
        es: "Anticipo del 30 % al reservar, no reembolsable en caso de cancelación",
      },
      { fr: "Solde 4 semaines avant l’arrivée", en: "Balance due 4 weeks before arrival", es: "Saldo 4 semanas antes de la llegada" },
      { fr: "Fêtes et événements non autorisés", en: "No parties or events", es: "No se permiten fiestas ni eventos" },
    ],
    more: [
      {
        heading: { fr: "Tarifs à la semaine", en: "Weekly rates", es: "Tarifas por semana" },
        items: [
          { fr: "Semaine de Noël : 9 920 €", en: "Christmas week: €9,920", es: "Semana de Navidad: 9.920 €" },
          { fr: "Semaine du jour de l’an : 12 400 €", en: "New Year week: €12,400", es: "Semana de Año Nuevo: 12.400 €" },
          {
            fr: "Janvier, février, mars hors vacances scolaires : 7 440 €",
            en: "January, February, March outside French school holidays: €7,440",
            es: "Enero, febrero y marzo fuera de vacaciones escolares: 7.440 €",
          },
          { fr: "Vacances de février : 9 920 €", en: "February school holidays: €9,920", es: "Vacaciones escolares de febrero: 9.920 €" },
          { fr: "Été (juillet, août) : 5 580 €", en: "Summer (July, August): €5,580", es: "Verano (julio y agosto): 5.580 €" },
          { fr: "Intersaison : 4 960 €", en: "Between seasons: €4,960", es: "Temporada intermedia: 4.960 €" },
          {
            fr: "Ménage de fin de séjour et conciergerie Boutiq Chalet compris",
            en: "End-of-stay cleaning and Boutiq Chalet concierge included",
            es: "Limpieza de fin de estancia y conserjería de Boutiq Chalet incluidas",
          },
        ],
      },
      {
        heading: { fr: "Organisation du chalet", en: "Layout", es: "Distribución del chalet" },
        items: [
          {
            fr: "Rez-de-chaussée : chambres 2, 3 et 4",
            en: "Ground floor: bedrooms 2, 3 and 4",
            es: "Planta baja: dormitorios 2, 3 y 4",
          },
          {
            fr: "Rez-de-jardin : salon, salle à manger, cuisine, coin télévision, accès à la terrasse et au jardin",
            en: "Garden level: living room, dining room, kitchen, TV corner, access to the terrace and garden",
            es: "Planta jardín: salón, comedor, cocina, rincón de televisión, acceso a la terraza y al jardín",
          },
          {
            fr: "1er étage : chambre 1",
            en: "First floor: bedroom 1",
            es: "Primera planta: dormitorio 1",
          },
        ],
      },
    ],
    bedrooms: [
      {
        name: { fr: "Chambre 1 — 1er étage", en: "Bedroom 1 — first floor", es: "Dormitorio 1 — primera planta" },
        photos: [15],
      },
      {
        name: { fr: "Chambre 2 — rez-de-chaussée", en: "Bedroom 2 — ground floor", es: "Dormitorio 2 — planta baja" },
        photos: [16],
      },
      {
        name: { fr: "Chambre 3 — rez-de-chaussée", en: "Bedroom 3 — ground floor", es: "Dormitorio 3 — planta baja" },
        detail: {
          fr: "Lit double ; dans un second espace, deux lits superposés",
          en: "Double bed; in a second area, two bunk beds",
          es: "Cama doble; en un segundo espacio, dos literas",
        },
        photos: [17, 18],
      },
      {
        name: { fr: "Chambre 4 — rez-de-chaussée", en: "Bedroom 4 — ground floor", es: "Dormitorio 4 — planta baja" },
        photos: [19],
      },
    ],
    location: {
      label: {
        fr: "Demi-Quartier, Megève — Haute-Savoie",
        en: "Demi-Quartier, Megève — Haute-Savoie, France",
        es: "Demi-Quartier, Megève — Alta Saboya, Francia",
      },
      lat: 45.875,
      lng: 6.625,
      zoom: 12,
    },
    photoKey: "megeve",
    hero: 1,
    pending: [
      "Photos des chambres d’après les fichiers « bed 1 » à « bed 4 » envoyés le 30/10 (2 photos pour la chambre 3). « bed 1 » est la chambre mansardée : elle devient la chambre 1 (1er étage) et l’ancienne chambre 4 devient la chambre 4 du rez-de-chaussée. Les dimensions de literie ont été retirées à la demande du propriétaire.",
      "La photo d’ouverture (chalet sous la neige) semble retouchée : confirmer qu’elle peut être utilisée.",
      "Inclus : ménage de fin de séjour et conciergerie Boutiq Chalet (d’après la grille de prix). Draps et serviettes : la mention « non fournis » a été retirée — préciser s’ils sont fournis.",
      "Tarifs : « Intersaison 4 960 € » apparaissait deux fois dans la grille, affiché une seule fois. Préciser les dates de chaque période si besoin.",
      "Caution : l’ancien site indiquait 2 000 € en français mais 3 000 € en anglais. Le nouveau site affiche 2 000 € partout — à confirmer.",
      "Avis clients authentiques pour ce chalet.",
    ],
  },

  /* ---- Bali ------------------------------------------------------------- */
  {
    slug: "villa-hatari-bali",
    destination: "bali",
    adjoining: "villa-tarita-bali",
    bookingUrl: "https://booking.baliexception.com/rentals/villa-canggu-hatari-404248.html",
    title: "Villa Hatari",
    kind: { fr: "Villa", en: "Villa", es: "Villa" },
    locality: { fr: "Umalas, Bali", en: "Umalas, Bali", es: "Umalas, Bali" },
    tagline: {
      fr: "Trois suites et une piscine privée, à cinq minutes de Canggu.",
      en: "Three suites and a private pool, five minutes from Canggu.",
      es: "Tres suites y una piscina privada, a cinco minutos de Canggu.",
    },
    intro: [
      {
        fr: "À Umalas, à cinq minutes de Canggu, Villa Hatari s’organise autour d’un jardin tropical et d’une piscine privée.",
        en: "In Umalas, five minutes from Canggu, Villa Hatari is laid out around a tropical garden and a private pool.",
        es: "En Umalas, a cinco minutos de Canggu, Villa Hatari se organiza en torno a un jardín tropical y una piscina privada.",
      },
      {
        fr: "Elle compte trois chambres climatisées avec salle d’eau privative et un grand séjour entièrement ouvert, avec coin cuisine.",
        en: "It has three air-conditioned bedrooms with private shower rooms and a large, fully open living area with a kitchen.",
        es: "Cuenta con tres dormitorios climatizados con baño privado y un amplio salón completamente abierto, con cocina.",
      },
    ],
    capacity: { bedrooms: 3, bathrooms: 3 },
    highlights: [
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
      { icon: "view", label: { fr: "5 min de Canggu", en: "5 min from Canggu", es: "A 5 min de Canggu" } },
    ],
    amenities: [
      { fr: "3 chambres climatisées avec salle d’eau privative", en: "3 air-conditioned bedrooms with private shower rooms", es: "3 dormitorios climatizados con baño privado" },
      { fr: "Séjour entièrement ouvert avec coin cuisine", en: "Fully open living area with kitchen", es: "Salón completamente abierto con cocina" },
      { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" },
      { fr: "Jardin tropical", en: "Tropical garden", es: "Jardín tropical" },
    ],
    included: [],
    extras: [],
    conditions: [],
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [8, 9, 10] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [11, 12, 13] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [15, 14, 16, 17] },
    ],
    location: {
      label: { fr: "Umalas, Bali — Indonésie", en: "Umalas, Bali — Indonesia", es: "Umalas, Bali — Indonesia" },
      lat: -8.66,
      lng: 115.155,
      zoom: 13,
    },
    photoKey: "hatari",
    hero: 1,
    pending: [
      "Capacité d’accueil (nombre de personnes).",
      "Photos des chambres complétées avec le dossier Google Drive de Bali Exception (29/10) : vérifier l’attribution chambre par chambre.",
      "Services inclus (personnel, petit-déjeuner, ménage…) et services en supplément avec tarifs.",
      "Conditions de location (caution, durée minimale, acompte).",
      "Avis clients authentiques pour cette villa.",
    ],
  },
  {
    slug: "villa-tarita-bali",
    destination: "bali",
    adjoining: "villa-hatari-bali",
    bookingUrl: "https://booking.baliexception.com/rentals/villa-kerobokan-tarita-404900.html",
    title: "Villa Tarita",
    kind: { fr: "Villa", en: "Villa", es: "Villa" },
    locality: { fr: "Umalas, Bali", en: "Umalas, Bali", es: "Umalas, Bali" },
    tagline: {
      fr: "Quatre suites, une salle de billard et la vue sur les rizières.",
      en: "Four suites, a billiard room and views over the rice fields.",
      es: "Cuatro suites, sala de billar y vistas a los arrozales.",
    },
    intro: [
      {
        fr: "Voisine de Villa Hatari, Villa Tarita offre une très belle vue sur les rizières d’Umalas.",
        en: "Next door to Villa Hatari, Villa Tarita enjoys a beautiful view over the rice fields of Umalas.",
        es: "Vecina de Villa Hatari, Villa Tarita disfruta de una preciosa vista sobre los arrozales de Umalas.",
      },
      {
        fr: "Elle dispose de quatre suites climatisées avec salle d’eau — trois au rez-de-chaussée, une à l’étage —, d’un séjour ouvert avec coin cuisine, d’une salle de billard et d’une piscine privée.",
        en: "It has four air-conditioned suites with shower rooms — three on the ground floor, one upstairs — an open living area with kitchen, a billiard room and a private pool.",
        es: "Dispone de cuatro suites climatizadas con baño —tres en la planta baja y una en la planta superior—, un salón abierto con cocina, una sala de billar y una piscina privada.",
      },
    ],
    capacity: { bedrooms: 4, bathrooms: 4 },
    highlights: [
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
      { icon: "view", label: { fr: "Vue sur les rizières", en: "Rice-field views", es: "Vistas a los arrozales" } },
    ],
    amenities: [
      {
        fr: "4 suites climatisées avec salle d’eau — 3 au rez-de-chaussée, 1 à l’étage",
        en: "4 air-conditioned suites with shower rooms — 3 on the ground floor, 1 upstairs",
        es: "4 suites climatizadas con baño — 3 en la planta baja, 1 en la planta superior",
      },
      { fr: "Séjour ouvert avec coin cuisine", en: "Open living area with kitchen", es: "Salón abierto con cocina" },
      { fr: "Salle de billard", en: "Billiard room", es: "Sala de billar" },
      { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" },
      { fr: "Vue sur les rizières", en: "Views over the rice fields", es: "Vistas a los arrozales" },
    ],
    included: [],
    extras: [],
    conditions: [],
    bedrooms: [
      { name: { fr: "Suite 1", en: "Suite 1", es: "Suite 1" }, photos: [17, 18, 19] },
      { name: { fr: "Suite 2", en: "Suite 2", es: "Suite 2" }, photos: [14, 15, 16] },
      { name: { fr: "Suite 3", en: "Suite 3", es: "Suite 3" }, photos: [10, 12, 13] },
      { name: { fr: "Suite 4 — à l’étage", en: "Suite 4 — upstairs", es: "Suite 4 — planta superior" }, photos: [20, 21, 22] },
    ],
    location: {
      label: { fr: "Umalas, Bali — Indonésie", en: "Umalas, Bali — Indonesia", es: "Umalas, Bali — Indonesia" },
      lat: -8.66,
      lng: 115.155,
      zoom: 13,
    },
    photoKey: "tarita",
    hero: 1,
    pending: [
      "Capacité d’accueil (nombre de personnes).",
      "Services inclus et services en supplément avec tarifs.",
      "Conditions de location (caution, durée minimale, acompte).",
      "Photos des chambres complétées avec le dossier Google Drive de Bali Exception (29/10) ; la suite à l’étage utilise désormais les nouvelles photos. Vérifier l’attribution suite par suite.",
      "Deux photos du dossier Tarita sont nommées « Hatari_80/82 » : confirmer qu’elles montrent bien Villa Tarita (« Hatari_76 » est confirmée : c’est la suite 2).",
      "Avis clients authentiques pour cette villa.",
    ],
  },
];

/* ------------------------------------------------------------------------ */

/**
 * Optional single-listing preview: NEXT_PUBLIC_SITE_ONLY=<estate or property slug>
 * limits the whole site to that listing (an estate keeps its houses).
 */
const ONLY = process.env.NEXT_PUBLIC_SITE_ONLY;
const onlyEstate = ONLY
  ? ALL_ESTATES.find((e) => e.slug === ONLY) ??
    ALL_ESTATES.find((e) => e.slug === ALL_PROPERTIES.find((p) => p.slug === ONLY)?.estate)
  : undefined;

export const PROPERTIES: Property[] = !ONLY
  ? ALL_PROPERTIES
  : ALL_PROPERTIES.filter((p) => p.slug === ONLY || (onlyEstate && p.estate === onlyEstate.slug));
export const ESTATES: Estate[] = !ONLY ? ALL_ESTATES : onlyEstate ? [onlyEstate] : [];
export const DESTINATIONS: Destination[] = !ONLY
  ? ALL_DESTINATIONS
  : ALL_DESTINATIONS.filter((d) =>
      [...ESTATES, ...PROPERTIES].some((x) => x.destination === d.key),
    );

export const getProperty = (slug: string) => PROPERTIES.find((p) => p.slug === slug);
export const getEstate = (slug: string) => ESTATES.find((e) => e.slug === slug);
export const getDestination = (key: DestinationKey) =>
  DESTINATIONS.find((d) => d.key === key)!;

export const propertiesOf = (key: DestinationKey) =>
  PROPERTIES.filter((p) => p.destination === key);
export const housesOf = (estateSlug: string) =>
  PROPERTIES.filter((p) => p.estate === estateSlug);

/** Photos for a property, falling back to its estate's when it has none yet. */
export const photoKeyOf = (p: Property) =>
  p.photoKey ?? (p.estate ? getEstate(p.estate)!.photoKey : "domaine");
export const heroKeyOf = (p: Property) => p.heroKey ?? photoKeyOf(p);
