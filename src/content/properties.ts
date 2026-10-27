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
  | "golf"
  | "link";

export type Fact = { icon: FactIcon; label: I18n };

export type Section = { heading: I18n; items: I18n[] };

export type Location = {
  /** Shown under the map, e.g. "La Palmeraie, Marrakech". */
  label: I18n;
  lat: number;
  lng: number;
  zoom: number;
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
  photoKey: string;
  /**
   * For each gallery photo, in order, the house it shows (a property slug),
   * or null for the shared grounds. Used as captions on the estate page.
   */
  photoHouses: (string | null)[];
  hero: number;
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

export const DESTINATIONS: Destination[] = [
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
    fr: "Domaine Étoile des Sables — Marrakech, Maroc",
    en: "Étoile des Sables estate — Marrakech, Morocco",
    es: "Dominio Étoile des Sables — Marrakech, Marruecos",
  },
  lat: 31.67,
  lng: -7.96,
  zoom: 11,
};

const ESTATE_CONDITIONS_PENDING =
  "Conditions de location (caution, durée minimale, acompte) à confirmer pour cette maison.";

export const ESTATES: Estate[] = [
  {
    slug: "domaine-etoile-des-sables-marrakech",
    destination: "marrakech",
    title: "Domaine Étoile des Sables",
    kind: { fr: "Domaine", en: "Estate", es: "Dominio" },
    tagline: {
      fr: "Trois maisons indépendantes sur un domaine d’environ deux hectares.",
      en: "Three independent houses on an estate of about two hectares.",
      es: "Tres casas independientes en un dominio de unas dos hectáreas.",
    },
    intro: [
      {
        fr: "À Marrakech, le domaine Étoile des Sables s’étend sur près de deux hectares d’oliviers, de pelouses et de jardins secs. Il réunit trois maisons : Perle des Sables, Casa des Sables et Cocon des Sables.",
        en: "In Marrakech, the Étoile des Sables estate spreads over nearly two hectares of olive trees, lawns and dry gardens. It brings together three houses: Perle des Sables, Casa des Sables and Cocon des Sables.",
        es: "En Marrakech, el dominio Étoile des Sables se extiende sobre casi dos hectáreas de olivos, césped y jardines secos. Reúne tres casas: Perle des Sables, Casa des Sables y Cocon des Sables.",
      },
      {
        fr: "Chaque maison est indépendante, avec son propre accès, et se loue séparément.",
        en: "Each house is independent, with its own access, and is rented separately.",
        es: "Cada casa es independiente, con su propio acceso, y se alquila por separado.",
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
        fr: "Trois maisons indépendantes, chacune avec son accès",
        en: "Three independent houses, each with its own access",
        es: "Tres casas independientes, cada una con su acceso",
      },
      {
        fr: "Terrain multisport",
        en: "Multi-sport court",
        es: "Pista multideporte",
      },
      {
        fr: "Terrain de pétanque",
        en: "Pétanque court",
        es: "Pista de petanca",
      },
    ],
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
      "Confirmer les équipements partagés par les trois maisons (terrain multisport, pétanque) et s’ils sont accessibles à toutes.",
      "Confirmer le quartier exact (l’ancien site indiquait « la Palmeraie ») et la position à afficher sur la carte.",
      "La photo d’ouverture (pelouse et piscine) et la vue aérienne (photo 2) semblent retouchées : confirmer qu’elles peuvent être publiées.",
    ],
  },
];

/* ------------------------------------------------------------------------ */

export const PROPERTIES: Property[] = [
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
      fr: "Une villa contemporaine de 1 000 m² face à l’Atlas, deux piscines et un hammam.",
      en: "A 1,000 m² contemporary villa facing the Atlas, with two pools and a hammam.",
      es: "Una villa contemporánea de 1.000 m² frente al Atlas, con dos piscinas y hammam.",
    },
    intro: [
      {
        fr: "La plus grande maison du domaine : 1 000 m² de lignes contemporaines, de pierre et de bois, ouverts sur les oliviers, la grande piscine et, au loin, les sommets de l’Atlas.",
        en: "The largest house on the estate: 1,000 m² of contemporary lines, stone and wood, opening onto the olive trees, the long pool and, in the distance, the peaks of the Atlas.",
        es: "La casa más grande del dominio: 1.000 m² de líneas contemporáneas, piedra y madera, abiertos a los olivos, a la gran piscina y, a lo lejos, a las cumbres del Atlas.",
      },
      {
        fr: "Six chambres avec salle de bain, dont deux dans un pavillon indépendant de l’autre côté de la piscine, accueillent jusqu’à quinze personnes. Une piscine extérieure de 25 m, une piscine intérieure chauffée, un hammam et une salle de massage complètent la maison.",
        en: "Six bedrooms with private bathrooms — two of them in a separate pavilion across the pool — sleep up to fifteen guests. A 25-metre outdoor pool, a heated indoor pool, a hammam and a massage room complete the house.",
        es: "Seis dormitorios con baño, dos de ellos en un pabellón independiente al otro lado de la piscina, acogen hasta quince personas. Una piscina exterior de 25 m, una piscina interior climatizada, un hammam y una sala de masajes completan la casa.",
      },
      {
        fr: "Le personnel de maison est présent pendant tout le séjour : ménage, cuisine, jardin et gardiennage sont assurés par l’équipe sur place.",
        en: "House staff are on hand throughout your stay: cleaning, cooking, gardening and security are looked after by the team on site.",
        es: "El personal de la casa está presente durante toda la estancia: limpieza, cocina, jardín y vigilancia corren a cargo del equipo in situ.",
      },
    ],
    capacity: { bedrooms: 6, bathrooms: 6, guests: 15, area: 1000 },
    highlights: [
      { icon: "pool", label: { fr: "2 piscines, dont 1 chauffée", en: "2 pools, 1 heated", es: "2 piscinas, 1 climatizada" } },
      { icon: "spa", label: { fr: "Hammam & massages", en: "Hammam & massages", es: "Hammam y masajes" } },
      { icon: "staff", label: { fr: "Personnel de maison inclus", en: "House staff included", es: "Personal de servicio incluido" } },
      { icon: "view", label: { fr: "Vue sur l’Atlas", en: "Atlas view", es: "Vistas al Atlas" } },
    ],
    amenities: [
      { fr: "Piscine extérieure de 25 m", en: "25-metre outdoor pool", es: "Piscina exterior de 25 m" },
      {
        fr: "Piscine intérieure de 8 m avec nage à contre-courant (chauffage en supplément)",
        en: "8-metre indoor pool with counter-current swimming (heating at extra charge)",
        es: "Piscina interior de 8 m con nado contracorriente (climatización con suplemento)",
      },
      { fr: "Hammam (chauffage en supplément) et salle de massage", en: "Hammam (heating at extra charge) and massage room", es: "Hammam (calefacción con suplemento) y sala de masajes" },
      { fr: "Salle de sport et de yoga", en: "Gym and yoga room", es: "Sala de deporte y de yoga" },
      { fr: "Séjour, salle à manger, bureau, cuisine équipée", en: "Living room, dining room, study, fitted kitchen", es: "Salón, comedor, despacho, cocina equipada" },
      { fr: "Patio intérieur et nombreuses terrasses", en: "Inner patio and many terraces", es: "Patio interior y numerosas terrazas" },
      { fr: "Grand jardin d’oliviers", en: "Large olive garden", es: "Gran jardín de olivos" },
      {
        fr: "Espace de jeux pour les enfants : balançoires, trampoline, tennis de table",
        en: "Children’s play area: swings, trampoline, table tennis",
        es: "Zona de juegos infantil: columpios, cama elástica, ping-pong",
      },
      { fr: "Climatisation, chauffage, cheminées", en: "Air conditioning, heating, fireplaces", es: "Aire acondicionado, calefacción, chimeneas" },
      { fr: "Wi-Fi, espace télévision par satellite, lecteur DVD", en: "Wi-Fi, satellite TV area, DVD player", es: "Wi-Fi, zona de televisión por satélite, reproductor de DVD" },
      { fr: "Lave-linge, sèche-linge", en: "Washing machine, tumble dryer", es: "Lavadora, secadora" },
      { fr: "Coffre-fort et sèche-cheveux dans les chambres", en: "Safe and hair dryer in the bedrooms", es: "Caja fuerte y secador en los dormitorios" },
      { fr: "Parking privé", en: "Private parking", es: "Aparcamiento privado" },
      { fr: "Maison non-fumeur", en: "Non-smoking house", es: "Casa para no fumadores" },
    ],
    included: [
      {
        fr: "Personnel de maison : entretien, cuisinière, jardinier, gardien",
        en: "House staff: housekeeping, cook, gardener, caretaker",
        es: "Personal de servicio: limpieza, cocinera, jardinero, guarda",
      },
      {
        fr: "Les courses s’organisent avec le personnel ; nourriture et boissons restent à votre charge",
        en: "Grocery shopping is arranged with the staff; food and drinks are at your expense",
        es: "La compra se organiza con el personal; la comida y la bebida corren a su cargo",
      },
      { fr: "Transfert depuis l’aéroport à l’arrivée", en: "Airport transfer on arrival", es: "Traslado desde el aeropuerto a la llegada" },
      { fr: "Linge de maison, serviettes de bain et de piscine", en: "Bed linen, bath and pool towels", es: "Ropa de cama, toallas de baño y de piscina" },
      { fr: "Produits d’accueil (shampoing, gel douche, savon)", en: "Toiletries (shampoo, shower gel, soap)", es: "Artículos de aseo (champú, gel, jabón)" },
      { fr: "Lit bébé jusqu’à 3 ans", en: "Baby cot up to 3 years old", es: "Cuna hasta 3 años" },
    ],
    extras: [
      {
        fr: "Piscine intérieure et hammam chauffés, à volonté : 490 € par semaine",
        en: "Heated indoor pool and hammam, unlimited use: €490 per week",
        es: "Piscina interior y hammam climatizados, uso ilimitado: 490 € por semana",
      },
      {
        fr: "Hammam seul, à volonté : 250 € par semaine",
        en: "Hammam only, unlimited use: €250 per week",
        es: "Solo hammam, uso ilimitado: 250 € por semana",
      },
      {
        fr: "Au-delà de 12 personnes (15 au maximum) : 300 € par semaine",
        en: "Over 12 guests (15 maximum): €300 per week",
        es: "Más de 12 personas (15 como máximo): 300 € por semana",
      },
      {
        fr: "Massages, soins du corps et du visage : selon les prestations",
        en: "Massages, body and facial treatments: priced per treatment",
        es: "Masajes, tratamientos corporales y faciales: según el servicio",
      },
      {
        fr: "Chauffeur ou taxi pendant le séjour, sur demande auprès de l’équipe",
        en: "Driver or taxi during your stay, on request from the team",
        es: "Chófer o taxi durante la estancia, a petición del equipo",
      },
    ],
    conditions: [
      { fr: "Séjour de 3 nuits minimum", en: "3-night minimum stay", es: "Estancia mínima de 3 noches" },
      { fr: "Caution de 3 000 €, restituée en fin de séjour", en: "€3,000 deposit, returned at the end of the stay", es: "Fianza de 3.000 €, devuelta al final de la estancia" },
      {
        fr: "Acompte de 30 % à la réservation, non remboursable en cas d’annulation",
        en: "30% down payment on booking, non-refundable on cancellation",
        es: "Anticipo del 30 % al reservar, no reembolsable en caso de cancelación",
      },
      { fr: "Solde 4 semaines avant l’arrivée", en: "Balance due 4 weeks before arrival", es: "Saldo 4 semanas antes de la llegada" },
      { fr: "Un bureau reste réservé à l’usage des propriétaires", en: "One study is kept for the owners’ use", es: "Un despacho queda reservado para uso de los propietarios" },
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
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [30] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [31] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [32, 33] },
      { name: { fr: "Chambre 4", en: "Bedroom 4", es: "Dormitorio 4" }, photos: [34] },
      { name: { fr: "Chambre 5", en: "Bedroom 5", es: "Dormitorio 5" }, photos: [35] },
      { name: { fr: "Chambre 6", en: "Bedroom 6", es: "Dormitorio 6" }, photos: [36, 37] },
    ],
    location: MARRAKECH_PALMERAIE,
    photoKey: "perle",
    hero: 1,
    pending: [
      "Perle des Sables reprend la fiche de l’ancienne « Villa Étoile des Sables » (1 000 m², 6 chambres, 15 personnes, tarifs des suppléments) : confirmer que ces informations sont toujours exactes.",
      "Attribuer chaque photo de chambre à la bonne chambre (suite à l’étage, 3 chambres de la maison, 2 chambres du pavillon) — l’ordre actuel est provisoire.",
      "L’ancien site mentionnait une « salle de yoga » ; les nouvelles photos montrent aussi une salle de sport : confirmer.",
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
      fr: "Terre crue, bois flotté et cactus, autour d’une piscine privée.",
      en: "Raw earth, driftwood and cacti, around a private pool.",
      es: "Tierra cruda, madera flotada y cactus, en torno a una piscina privada.",
    },
    intro: [
      {
        fr: "Sur le domaine Étoile des Sables, Casa des Sables cultive une atmosphère plus bohème : enduits couleur sable, suspensions en osier, grands salons ouverts sur un jardin de cactus et d’herbes folles.",
        en: "On the Étoile des Sables estate, Casa des Sables has a more bohemian feel: sand-coloured walls, wicker pendants, and wide lounges opening onto a garden of cacti and wild grasses.",
        es: "En el dominio Étoile des Sables, Casa des Sables cultiva un ambiente más bohemio: paredes color arena, lámparas de mimbre y amplios salones abiertos a un jardín de cactus y hierbas silvestres.",
      },
      {
        fr: "La maison dispose de sa propre piscine, d’un grand salon d’été sous pergola, d’une salle de sport et d’une salle de massage.",
        en: "The house has its own pool, a large covered summer lounge, a gym and a massage room.",
        es: "La casa cuenta con su propia piscina, un gran salón de verano bajo pérgola, una sala de deporte y una sala de masajes.",
      },
    ],
    capacity: {},
    highlights: [
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
      { icon: "spa", label: { fr: "Salle de massage", en: "Massage room", es: "Sala de masajes" } },
    ],
    amenities: [
      { fr: "Piscine privée et transats", en: "Private pool and sun loungers", es: "Piscina privada y tumbonas" },
      { fr: "Salon d’été et salle à manger sous pergola", en: "Covered summer lounge and outdoor dining", es: "Salón de verano y comedor bajo pérgola" },
      { fr: "Séjour et salle à manger ouverts sur le jardin", en: "Living and dining room opening onto the garden", es: "Salón y comedor abiertos al jardín" },
      { fr: "Salle de sport", en: "Gym", es: "Sala de deporte" },
      { fr: "Salle de massage", en: "Massage room", es: "Sala de masajes" },
      { fr: "Bureau", en: "Study", es: "Despacho" },
    ],
    included: [],
    extras: [],
    conditions: [],
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [15] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [16] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [17, 20] },
      { name: { fr: "Chambre 4", en: "Bedroom 4", es: "Dormitorio 4" }, photos: [18] },
      { name: { fr: "Chambre 5", en: "Bedroom 5", es: "Dormitorio 5" }, photos: [19] },
    ],
    location: MARRAKECH_PALMERAIE,
    photoKey: "casa",
    hero: 1,
    pending: [
      "Les photos ont été reçues sous le nom « Villa Kasbah des Sables » : confirmer qu’il s’agit bien de Casa des Sables.",
      "Nombre de chambres, de salles de bain et capacité d’accueil.",
      "Surface de la maison.",
      "Services inclus (personnel de maison ?), services en supplément et tarifs.",
      ESTATE_CONDITIONS_PENDING,
      "Attribuer les photos de chambres (5 chambres semblent visibles) — à confirmer.",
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
        fr: "Plus petite et plus secrète, Cocon des Sables est la troisième maison du domaine Étoile des Sables : une maison de plain-pied aux murs couleur sable, posée dans un jardin de graminées et d’oliviers.",
        en: "Smaller and more secluded, Cocon des Sables is the third house on the Étoile des Sables estate: a single-storey, sand-coloured house set in a garden of grasses and olive trees.",
        es: "Más pequeña y recogida, Cocon des Sables es la tercera casa del dominio Étoile des Sables: una casa de una sola planta, de muros color arena, en un jardín de gramíneas y olivos.",
      },
      {
        fr: "De grandes baies vitrées ouvrent le séjour sur une terrasse abritée par une voile d’ombrage. Indépendante, avec son propre accès, la maison se loue seule ou avec Perle des Sables et Casa des Sables.",
        en: "Wide glass doors open the living room onto a terrace sheltered by a shade sail. Independent, with its own access, the house can be rented on its own or together with Perle des Sables and Casa des Sables.",
        es: "Grandes ventanales abren el salón a una terraza protegida por una vela de sombra. Independiente, con su propio acceso, la casa se alquila sola o junto con Perle des Sables y Casa des Sables.",
      },
    ],
    capacity: {},
    highlights: [],
    amenities: [
      { fr: "Maison de plain-pied", en: "Single-storey house", es: "Casa de una sola planta" },
      { fr: "Séjour ouvert avec coin cuisine", en: "Open living room with kitchen", es: "Salón abierto con cocina" },
      { fr: "Terrasse ombragée par une voile", en: "Terrace shaded by a sail", es: "Terraza con vela de sombra" },
      { fr: "Jardin de graminées et d’oliviers", en: "Garden of grasses and olive trees", es: "Jardín de gramíneas y olivos" },
      { fr: "Chambre avec salle d’eau", en: "Bedroom with shower room", es: "Dormitorio con baño" },
    ],
    included: [],
    extras: [],
    conditions: [],
    bedrooms: [
      { name: { fr: "Chambre", en: "Bedroom", es: "Dormitorio" }, photos: [8] },
    ],
    location: MARRAKECH_PALMERAIE,
    photoKey: "cocon",
    hero: 1,
    pending: [
      "Photos reçues : 9 vues (extérieurs, séjour, une chambre, une salle d’eau). S’il y a d’autres chambres, prévoir au moins une photo de chacune.",
      "Nombre de chambres, de salles de bain et capacité d’accueil ; surface.",
      "Piscine : la maison a-t-elle la sienne, ou accès à celle d’une autre maison du domaine ?",
      "Équipements, services inclus (personnel de maison ?) et services en supplément avec tarifs.",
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
      fr: "Une villa lumineuse à deux pas du golf d’Amelkis.",
      en: "A light-filled villa a stone’s throw from the Amelkis golf course.",
      es: "Una villa luminosa a dos pasos del golf de Amelkis.",
    },
    intro: [
      {
        fr: "Indépendante du domaine Étoile des Sables, Villa Inaïa se trouve à proximité immédiate du golf d’Amelkis. Pierre sèche, bois clair et zelliges composent une maison lumineuse, tournée vers une longue piscine bordée de gazon et d’oliviers.",
        en: "Separate from the Étoile des Sables estate, Villa Inaïa lies right next to the Amelkis golf course. Dry stone, pale wood and zellige tiles make for a bright house, turned towards a long pool edged with lawn and olive trees.",
        es: "Independiente del dominio Étoile des Sables, Villa Inaïa se encuentra junto al golf de Amelkis. Piedra seca, madera clara y azulejos zellige componen una casa luminosa, orientada hacia una larga piscina rodeada de césped y olivos.",
      },
      {
        fr: "Les pièces de vie s’ouvrent largement sur de grands salons extérieurs ombragés, et chaque chambre dispose de sa salle de bain.",
        en: "The living areas open wide onto large shaded outdoor lounges, and every bedroom has its own bathroom.",
        es: "Las zonas de estar se abren a amplios salones exteriores a la sombra, y cada dormitorio tiene su propio baño.",
      },
    ],
    capacity: {},
    highlights: [
      { icon: "golf", label: { fr: "Proche du golf d’Amelkis", en: "Next to Amelkis golf", es: "Junto al golf de Amelkis" } },
      { icon: "pool", label: { fr: "Piscine privée", en: "Private pool", es: "Piscina privada" } },
    ],
    amenities: [
      { fr: "Longue piscine privée et jardin", en: "Long private pool and garden", es: "Larga piscina privada y jardín" },
      { fr: "Salons extérieurs ombragés", en: "Shaded outdoor lounges", es: "Salones exteriores a la sombra" },
      { fr: "Salle à manger extérieure sous pergola", en: "Outdoor dining under a pergola", es: "Comedor exterior bajo pérgola" },
      { fr: "Grand séjour avec cheminée, salle à manger", en: "Large living room with fireplace, dining room", es: "Gran salón con chimenea, comedor" },
      { fr: "Chambres avec salle de bain privative", en: "Bedrooms with private bathrooms", es: "Dormitorios con baño privado" },
    ],
    included: [],
    extras: [],
    conditions: [],
    bedrooms: [
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [17, 22] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [18, 23] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [19] },
      { name: { fr: "Chambre 4", en: "Bedroom 4", es: "Dormitorio 4" }, photos: [20] },
      { name: { fr: "Chambre 5", en: "Bedroom 5", es: "Dormitorio 5" }, photos: [21] },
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
    },
    photoKey: "inaia",
    hero: 1,
    pending: [
      "Nombre de chambres, de salles de bain et capacité d’accueil ; surface.",
      "Chauffage de la piscine, hammam, jacuzzi éventuels.",
      "Services inclus (personnel de maison, transfert…) et services en supplément avec tarifs.",
      "Conditions de location (caution, durée minimale, acompte).",
      "Attribuer les photos de chambres (5 chambres semblent visibles) — à confirmer.",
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
        fr: "Un authentique chalet de charme en vieux bois de 180 m², à Demi-Quartier, à 4 km du centre de Megève et à 1,5 km des remontées mécaniques de la Princesse.",
        en: "A genuine, characterful 180 m² chalet built of old timber, in Demi-Quartier, 4 km from the centre of Megève and 1.5 km from the Princesse ski lifts.",
        es: "Un auténtico chalet con encanto de madera antigua, de 180 m², en Demi-Quartier, a 4 km del centro de Megève y a 1,5 km de los remontes de la Princesse.",
      },
      {
        fr: "Quatre chambres pour dix personnes, un sauna, une cheminée et une vue magnifique sur le Mont-Blanc, dans un quartier résidentiel très calme.",
        en: "Four bedrooms for ten guests, a sauna, a fireplace and a magnificent view of Mont Blanc, in a very quiet residential area.",
        es: "Cuatro dormitorios para diez personas, sauna, chimenea y una vista magnífica al Mont Blanc, en una zona residencial muy tranquila.",
      },
    ],
    capacity: { bedrooms: 4, bathrooms: 3, guests: 10, area: 180 },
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
    ],
    extras: [
      {
        fr: "Draps et serviettes non fournis : location possible dans la station, ou linge personnel",
        en: "Sheets and towels are not provided: they can be hired in the resort, or bring your own",
        es: "No se incluyen sábanas ni toallas: pueden alquilarse en la estación o traer las propias",
      },
    ],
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
        heading: { fr: "Organisation du chalet", en: "Layout", es: "Distribución del chalet" },
        items: [
          {
            fr: "Rez-de-chaussée : chambres 1, 2 et 3",
            en: "Ground floor: bedrooms 1, 2 and 3",
            es: "Planta baja: dormitorios 1, 2 y 3",
          },
          {
            fr: "Rez-de-jardin : salon, salle à manger, cuisine, coin télévision, accès à la terrasse et au jardin",
            en: "Garden level: living room, dining room, kitchen, TV corner, access to the terrace and garden",
            es: "Planta jardín: salón, comedor, cocina, rincón de televisión, acceso a la terraza y al jardín",
          },
          {
            fr: "1er étage : chambre 4",
            en: "First floor: bedroom 4",
            es: "Primera planta: dormitorio 4",
          },
        ],
      },
    ],
    bedrooms: [
      {
        name: { fr: "Chambre 1 — rez-de-chaussée", en: "Bedroom 1 — ground floor", es: "Dormitorio 1 — planta baja" },
        detail: {
          fr: "Matelas 160 × 200 · couette 240 × 260 · 4 oreillers 50 × 70",
          en: "Mattress 160 × 200 cm · duvet 240 × 260 · 4 pillows 50 × 70",
          es: "Colchón de 160 × 200 · edredón de 240 × 260 · 4 almohadas de 50 × 70",
        },
        photos: [16],
      },
      {
        name: { fr: "Chambre 2 — rez-de-chaussée", en: "Bedroom 2 — ground floor", es: "Dormitorio 2 — planta baja" },
        detail: {
          fr: "Matelas 160 × 200 · couette 240 × 260 · 4 oreillers 50 × 70",
          en: "Mattress 160 × 200 cm · duvet 240 × 260 · 4 pillows 50 × 70",
          es: "Colchón de 160 × 200 · edredón de 240 × 260 · 4 almohadas de 50 × 70",
        },
        photos: [17, 18],
      },
      {
        name: { fr: "Chambre 3 — rez-de-chaussée", en: "Bedroom 3 — ground floor", es: "Dormitorio 3 — planta baja" },
        detail: {
          fr: "Lit double 180 × 200 (2 matelas joints), couette 240 × 260, 4 oreillers 50 × 70 ; dans un second espace, 2 lits superposés 90 × 200, couettes 140 × 200, 2 oreillers 50 × 70 chacun",
          en: "Double bed 180 × 200 cm (2 mattresses together), duvet 240 × 260, 4 pillows 50 × 70; in a second area, 2 bunk beds 90 × 200 cm, duvets 140 × 200, 2 pillows 50 × 70 each",
          es: "Cama doble de 180 × 200 (2 colchones juntos), edredón de 240 × 260, 4 almohadas de 50 × 70; en un segundo espacio, 2 literas de 90 × 200, edredones de 140 × 200, 2 almohadas de 50 × 70 cada una",
        },
        photos: [19, 20],
      },
      {
        name: { fr: "Chambre 4 — 1er étage", en: "Bedroom 4 — first floor", es: "Dormitorio 4 — primera planta" },
        detail: {
          fr: "Matelas 180 × 200 · couette 240 × 260 · 4 oreillers 50 × 70",
          en: "Mattress 180 × 200 cm · duvet 240 × 260 · 4 pillows 50 × 70",
          es: "Colchón de 180 × 200 · edredón de 240 × 260 · 4 almohadas de 50 × 70",
        },
        photos: [15],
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
      "Attribuer chaque photo de chambre à la bonne chambre — l’attribution actuelle est une proposition.",
      "La photo d’ouverture (chalet sous la neige) semble retouchée : confirmer qu’elle peut être utilisée.",
      "Confirmer que le chalet est loué sans personnel de maison (seul le ménage de fin de séjour est inclus).",
      "Caution : l’ancien site indiquait 2 000 € en français mais 3 000 € en anglais. Le nouveau site affiche 2 000 € partout — à confirmer.",
      "Avis clients authentiques pour ce chalet.",
    ],
  },

  /* ---- Bali ------------------------------------------------------------- */
  {
    slug: "villa-hatari-bali",
    destination: "bali",
    adjoining: "villa-tarita-bali",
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
      { name: { fr: "Chambre 1", en: "Bedroom 1", es: "Dormitorio 1" }, photos: [8, 9] },
      { name: { fr: "Chambre 2", en: "Bedroom 2", es: "Dormitorio 2" }, photos: [10] },
      { name: { fr: "Chambre 3", en: "Bedroom 3", es: "Dormitorio 3" }, photos: [12, 11] },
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
      "Services inclus (personnel, petit-déjeuner, ménage…) et services en supplément avec tarifs.",
      "Conditions de location (caution, durée minimale, acompte).",
      "Avis clients authentiques pour cette villa.",
    ],
  },
  {
    slug: "villa-tarita-bali",
    destination: "bali",
    adjoining: "villa-hatari-bali",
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
      { name: { fr: "Suite 1", en: "Suite 1", es: "Suite 1" }, photos: [10, 11] },
      { name: { fr: "Suite 2", en: "Suite 2", es: "Suite 2" }, photos: [12] },
      { name: { fr: "Suite 3", en: "Suite 3", es: "Suite 3" }, photos: [13] },
      { name: { fr: "Suite 4 — à l’étage", en: "Suite 4 — upstairs", es: "Suite 4 — planta superior" }, photos: [14] },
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
      "Trois photos du dossier Tarita sont nommées « Hatari_76/80/82 » : confirmer qu’elles montrent bien Villa Tarita.",
      "La photo de la suite à l’étage (« taritaold-13 ») est plus ancienne : à remplacer si possible.",
      "Avis clients authentiques pour cette villa.",
    ],
  },
];

/* ------------------------------------------------------------------------ */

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
