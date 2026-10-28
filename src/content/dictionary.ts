import type { Locale } from "./site";

type Dict = typeof fr;

/** "1 chambre" / "6 chambres". */
const n = (v: number, one: string, many: string) => `${v} ${v > 1 ? many : one}`;

const fr = {
  htmlTitle: "Villas Les Étoiles — Maisons privées à Marrakech, Megève et Bali",
  metaDescription:
    "Une collection de maisons privées à louer à Marrakech, Megève et Bali : le domaine Étoile des Sables, Villa Inaïa, le chalet Étoile des Neiges, Villas Hatari et Tarita.",
  skip: "Aller au contenu",
  nav: {
    home: "Accueil",
    properties: "Nos propriétés",
    reviews: "Avis",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
  },
  hero: {
    overline: "Collection privée",
    title: "Villas Les Étoiles",
    subtitle:
      "Des maisons privées à Marrakech, Megève et Bali, réunies par une même propriétaire et un même regard.",
    explore: "Découvrir",
  },
  home: {
    introOverline: "La collection",
    introTitle: "Une même famille de maisons, trois destinations.",
    introBody:
      "Villas Les Étoiles réunit les propriétés privées d’une même propriétaire : un domaine de trois maisons et une villa à Marrakech, un chalet à Megève et deux villas voisines à Bali. Sur place, des équipes dédiées préparent chaque séjour et accompagnent nos hôtes.",
    destinationsOverline: "Les destinations",
    estateHouses: "Trois maisons sur un même domaine",
    adjoiningNote:
      "Deux villas mitoyennes : à louer séparément, ou ensemble pour réunir familles et amis.",
    reviewsOverline: "Ils y ont séjourné",
    reviewsTitle: "Ce que disent nos hôtes",
    reviewsCta: "Lire tous les avis",
    contactOverline: "Réserver",
    contactTitle: "Parlons de votre séjour",
    contactBody:
      "Chaque destination a son équipe. Écrivez à celle qui s’occupe de la maison qui vous attire : elle vous répondra sur les disponibilités et l’organisation du séjour.",
  },
  estate: {
    houses: "Les trois maisons",
    together: "Louer plusieurs maisons",
    togetherBody:
      "Les maisons du domaine peuvent être réservées ensemble pour une famille ou un groupe d’amis. Chacun garde sa maison, son accès et son intimité, à quelques pas des autres.",
    grounds: "Le domaine",
    partOf: "Fait partie du domaine",
    otherHouses: "Les autres maisons du domaine",
    seeEstate: "Voir le domaine",
  },
  property: {
    discover: "Découvrir",
    gallery: "Galerie",
    galleryHint: "Touchez ou cliquez sur une photo pour l’ouvrir en plein écran.",
    photosSoon: "Les photographies de cette maison seront bientôt disponibles. En attendant, voici le domaine.",
    bedrooms: "Les chambres",
    details: "Informations pratiques",
    amenities: "Équipements",
    included: "Services inclus",
    extras: "Services en supplément",
    conditions: "Conditions de location",
    location: "Localisation",
    locationNote: "Position indicative. L’adresse exacte est communiquée à la réservation.",
    openMap: "Ouvrir dans OpenStreetMap",
    reviews: "Avis de nos hôtes",
    videos: "Vidéos",
    plans: "Plans",
    enquire: "Demander une disponibilité",
    enquireBody: (team: string) =>
      `Votre demande est adressée directement à l’équipe en charge de cette maison (${team}).`,
    backToAll: "Toutes les propriétés",
    photos: "photos",
    showAll: (n: number) => `Voir les ${n} photos`,
    otherProperties: "Autres propriétés",
    adjoiningTitle: "Deux villas mitoyennes",
    adjoiningBody: (other: string) =>
      `Cette villa est mitoyenne de ${other}. Les deux se louent séparément, ou ensemble pour un groupe qui souhaite séjourner côte à côte.`,
  },
  spec: {
    bedrooms: (v: number) => n(v, "chambre", "chambres"),
    bathrooms: (v: number) => n(v, "salle de bain", "salles de bain"),
    guests: (v: number) => `Jusqu’à ${v} personnes`,
    area: (v: number) => `${v.toLocaleString("fr-FR")} m²`,
  },
  lightbox: {
    open: "Agrandir la photo",
    close: "Fermer la galerie",
    prev: "Photo précédente",
    next: "Photo suivante",
    fullscreen: "Plein écran",
    counter: (i: number, n: number) => `Photo ${i} sur ${n}`,
  },
  reviews: {
    overline: "Avis",
    title: "Ils y ont séjourné",
    intro:
      "Ces témoignages ont été laissés par nos hôtes après leur séjour. Ils sont reproduits dans leur langue d’origine.",
    stayed: "Séjour de",
  },
  contact: {
    overline: "Contact",
    title: "Parlons de votre séjour",
    intro:
      "Chaque destination a son équipe sur place. Choisissez la maison qui vous intéresse : votre message sera adressé à la bonne personne.",
    whatsappNote: "Par WhatsApp de préférence",
    whatsapp: "Écrire sur WhatsApp",
    email: "Envoyer un e-mail",
    forProperties: "Pour",
    formTitle: "Préparer votre message",
    formHint:
      "Renseignez ces quelques informations : nous préparons votre message, vous n’avez plus qu’à l’envoyer.",
    fields: {
      name: "Votre nom",
      property: "Propriété",
      dates: "Dates envisagées",
      guests: "Nombre de voyageurs",
      message: "Votre message",
      chooseProperty: "Choisissez une propriété",
      datesPlaceholder: "ex. 12 – 19 juillet 2027",
      guestsPlaceholder: "ex. 8 adultes, 2 enfants",
      messagePlaceholder: "Une question, une demande particulière…",
    },
    sendWhatsapp: "Envoyer sur WhatsApp",
    sendEmail: "Envoyer par e-mail",
    pickFirst: "Choisissez d’abord la propriété qui vous intéresse.",
    mailFallback: "Si votre messagerie ne s’ouvre pas, écrivez-nous à",
    copyMessage: "Copier le message",
    copied: "Message copié",
    sendingTo: "Destinataire",
    subject: "Demande de disponibilité — Villas Les Étoiles",
    greeting: "Bonjour,",
    intro2: "Je souhaite des informations pour un séjour.",
    aboutProperty: (name: string, place: string) =>
      `Bonjour, je souhaite des informations sur ${name} à ${place}.`,
  },
  footer: {
    tagline: "Maisons privées à Marrakech, Megève et Bali",
    properties: "Propriétés",
    contacts: "Contacts",
    photoCredit: "Photographies",
    rights: "Tous droits réservés.",
  },
  langName: { fr: "Français", en: "English", es: "Español" } as Record<Locale, string>,
};

const en: Dict = {
  htmlTitle: "Villas Les Étoiles — Private homes in Marrakech, Megève and Bali",
  metaDescription:
    "A collection of private homes to rent in Marrakech, Megève and Bali: the Étoile des Sables estate, Villa Inaïa, the Étoile des Neiges chalet, Villas Hatari and Tarita.",
  skip: "Skip to content",
  nav: {
    home: "Home",
    properties: "Our properties",
    reviews: "Reviews",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    language: "Language",
  },
  hero: {
    overline: "A private collection",
    title: "Villas Les Étoiles",
    subtitle:
      "Private homes in Marrakech, Megève and Bali, brought together by one owner and one eye.",
    explore: "Explore",
  },
  home: {
    introOverline: "The collection",
    introTitle: "One family of homes, three destinations.",
    introBody:
      "Villas Les Étoiles brings together the private properties of a single owner: an estate of three houses and a villa in Marrakech, a chalet in Megève and two neighbouring villas in Bali. On site, dedicated teams prepare every stay and look after our guests.",
    destinationsOverline: "Destinations",
    estateHouses: "Three houses on one estate",
    adjoiningNote:
      "Two adjoining villas: rent one, or both together to bring family and friends side by side.",
    reviewsOverline: "They stayed here",
    reviewsTitle: "What our guests say",
    reviewsCta: "Read all reviews",
    contactOverline: "Book",
    contactTitle: "Let’s talk about your stay",
    contactBody:
      "Each destination has its own team. Write to the one in charge of the house you have in mind — they will answer about availability and help plan your stay.",
  },
  estate: {
    houses: "The three houses",
    together: "Renting several houses",
    togetherBody:
      "The houses on the estate can be booked together by a family or a group of friends. Everyone keeps their own house, entrance and privacy, a short walk from the others.",
    grounds: "The estate",
    partOf: "Part of the estate",
    otherHouses: "The other houses on the estate",
    seeEstate: "See the estate",
  },
  property: {
    discover: "Discover",
    gallery: "Gallery",
    galleryHint: "Tap or click any photo to open it full screen.",
    photosSoon: "Photographs of this house are coming soon. In the meantime, here is the estate.",
    bedrooms: "The bedrooms",
    details: "Practical information",
    amenities: "Amenities",
    included: "Included services",
    extras: "Services at extra charge",
    conditions: "Rental terms",
    location: "Location",
    locationNote: "Approximate position. The exact address is given on booking.",
    openMap: "Open in OpenStreetMap",
    reviews: "Guest reviews",
    videos: "Videos",
    plans: "Floor plans",
    enquire: "Check availability",
    enquireBody: (team: string) =>
      `Your request goes straight to the team who look after this house (${team}).`,
    backToAll: "All properties",
    photos: "photos",
    showAll: (n: number) => `Show all ${n} photos`,
    otherProperties: "Other properties",
    adjoiningTitle: "Two adjoining villas",
    adjoiningBody: (other: string) =>
      `This villa adjoins ${other}. They are rented separately, or together for a group who would like to stay side by side.`,
  },
  spec: {
    bedrooms: (v: number) => n(v, "bedroom", "bedrooms"),
    bathrooms: (v: number) => n(v, "bathroom", "bathrooms"),
    guests: (v: number) => `Up to ${v} guests`,
    area: (v: number) => `${v.toLocaleString("en-GB")} m²`,
  },
  lightbox: {
    open: "Enlarge photo",
    close: "Close gallery",
    prev: "Previous photo",
    next: "Next photo",
    fullscreen: "Full screen",
    counter: (i: number, n: number) => `Photo ${i} of ${n}`,
  },
  reviews: {
    overline: "Reviews",
    title: "They stayed here",
    intro:
      "These testimonials were left by our guests after their stay, and appear in the language they were written in.",
    stayed: "Stayed in",
  },
  contact: {
    overline: "Contact",
    title: "Let’s talk about your stay",
    intro:
      "Each destination has its own team on site. Choose the house you are interested in and your message will reach the right person.",
    whatsappNote: "WhatsApp preferred",
    whatsapp: "Message on WhatsApp",
    email: "Send an email",
    forProperties: "For",
    formTitle: "Prepare your message",
    formHint:
      "Fill in a few details and we will prepare your message — all you have to do is send it.",
    fields: {
      name: "Your name",
      property: "Property",
      dates: "Preferred dates",
      guests: "Number of guests",
      message: "Your message",
      chooseProperty: "Choose a property",
      datesPlaceholder: "e.g. 12 – 19 July 2027",
      guestsPlaceholder: "e.g. 8 adults, 2 children",
      messagePlaceholder: "A question, a particular request…",
    },
    sendWhatsapp: "Send on WhatsApp",
    sendEmail: "Send by email",
    pickFirst: "Please choose the property you are interested in first.",
    mailFallback: "If your email app does not open, write to us at",
    copyMessage: "Copy the message",
    copied: "Message copied",
    sendingTo: "Sent to",
    subject: "Availability request — Villas Les Étoiles",
    greeting: "Hello,",
    intro2: "I would like some information about a stay.",
    aboutProperty: (name: string, place: string) =>
      `Hello, I would like some information about ${name} in ${place}.`,
  },
  footer: {
    tagline: "Private homes in Marrakech, Megève and Bali",
    properties: "Properties",
    contacts: "Contacts",
    photoCredit: "Photography",
    rights: "All rights reserved.",
  },
  langName: { fr: "Français", en: "English", es: "Español" },
};

const es: Dict = {
  htmlTitle: "Villas Les Étoiles — Casas privadas en Marrakech, Megève y Bali",
  metaDescription:
    "Una colección de casas privadas en alquiler en Marrakech, Megève y Bali: el dominio Étoile des Sables, Villa Inaïa, el chalet Étoile des Neiges, Villas Hatari y Tarita.",
  skip: "Ir al contenido",
  nav: {
    home: "Inicio",
    properties: "Nuestras propiedades",
    reviews: "Opiniones",
    contact: "Contacto",
    menu: "Menú",
    close: "Cerrar",
    language: "Idioma",
  },
  hero: {
    overline: "Colección privada",
    title: "Villas Les Étoiles",
    subtitle:
      "Casas privadas en Marrakech, Megève y Bali, reunidas por una misma propietaria y una misma mirada.",
    explore: "Descubrir",
  },
  home: {
    introOverline: "La colección",
    introTitle: "Una misma familia de casas, tres destinos.",
    introBody:
      "Villas Les Étoiles reúne las propiedades privadas de una misma propietaria: un dominio de tres casas y una villa en Marrakech, un chalet en Megève y dos villas vecinas en Bali. Sobre el terreno, equipos dedicados preparan cada estancia y acompañan a nuestros huéspedes.",
    destinationsOverline: "Los destinos",
    estateHouses: "Tres casas en un mismo dominio",
    adjoiningNote:
      "Dos villas contiguas: se alquilan por separado o juntas, para reunir a familia y amigos.",
    reviewsOverline: "Se alojaron aquí",
    reviewsTitle: "Lo que dicen nuestros huéspedes",
    reviewsCta: "Leer todas las opiniones",
    contactOverline: "Reservar",
    contactTitle: "Hablemos de su estancia",
    contactBody:
      "Cada destino tiene su propio equipo. Escriba al que se ocupa de la casa que le interesa: le informará sobre la disponibilidad y la organización de la estancia.",
  },
  estate: {
    houses: "Las tres casas",
    together: "Alquilar varias casas",
    togetherBody:
      "Las casas del dominio pueden reservarse juntas para una familia o un grupo de amigos. Cada uno conserva su casa, su acceso y su intimidad, a pocos pasos de los demás.",
    grounds: "El dominio",
    partOf: "Forma parte del dominio",
    otherHouses: "Las otras casas del dominio",
    seeEstate: "Ver el dominio",
  },
  property: {
    discover: "Descubrir",
    gallery: "Galería",
    galleryHint: "Toque o haga clic en una foto para verla a pantalla completa.",
    photosSoon: "Las fotografías de esta casa estarán disponibles próximamente. Mientras tanto, le mostramos el dominio.",
    bedrooms: "Los dormitorios",
    details: "Información práctica",
    amenities: "Equipamiento",
    included: "Servicios incluidos",
    extras: "Servicios con suplemento",
    conditions: "Condiciones de alquiler",
    location: "Ubicación",
    locationNote: "Ubicación aproximada. La dirección exacta se facilita al reservar.",
    openMap: "Abrir en OpenStreetMap",
    reviews: "Opiniones de nuestros huéspedes",
    videos: "Vídeos",
    plans: "Planos",
    enquire: "Consultar disponibilidad",
    enquireBody: (team: string) =>
      `Su solicitud se envía directamente al equipo que se ocupa de esta casa (${team}).`,
    backToAll: "Todas las propiedades",
    photos: "fotos",
    showAll: (n: number) => `Ver las ${n} fotos`,
    otherProperties: "Otras propiedades",
    adjoiningTitle: "Dos villas contiguas",
    adjoiningBody: (other: string) =>
      `Esta villa es contigua a ${other}. Se alquilan por separado, o juntas para un grupo que desee alojarse puerta con puerta.`,
  },
  spec: {
    bedrooms: (v: number) => n(v, "dormitorio", "dormitorios"),
    bathrooms: (v: number) => n(v, "baño", "baños"),
    guests: (v: number) => `Hasta ${v} personas`,
    area: (v: number) => `${v.toLocaleString("es-ES")} m²`,
  },
  lightbox: {
    open: "Ampliar la foto",
    close: "Cerrar la galería",
    prev: "Foto anterior",
    next: "Foto siguiente",
    fullscreen: "Pantalla completa",
    counter: (i: number, n: number) => `Foto ${i} de ${n}`,
  },
  reviews: {
    overline: "Opiniones",
    title: "Se alojaron aquí",
    intro:
      "Estos testimonios los dejaron nuestros huéspedes tras su estancia y se reproducen en su idioma original.",
    stayed: "Estancia en",
  },
  contact: {
    overline: "Contacto",
    title: "Hablemos de su estancia",
    intro:
      "Cada destino tiene su equipo sobre el terreno. Elija la casa que le interesa y su mensaje llegará a la persona adecuada.",
    whatsappNote: "Preferiblemente por WhatsApp",
    whatsapp: "Escribir por WhatsApp",
    email: "Enviar un correo",
    forProperties: "Para",
    formTitle: "Preparar su mensaje",
    formHint:
      "Indique algunos datos: preparamos su mensaje y solo tendrá que enviarlo.",
    fields: {
      name: "Su nombre",
      property: "Propiedad",
      dates: "Fechas previstas",
      guests: "Número de viajeros",
      message: "Su mensaje",
      chooseProperty: "Elija una propiedad",
      datesPlaceholder: "p. ej. 12 – 19 de julio de 2027",
      guestsPlaceholder: "p. ej. 8 adultos, 2 niños",
      messagePlaceholder: "Una pregunta, una petición especial…",
    },
    sendWhatsapp: "Enviar por WhatsApp",
    sendEmail: "Enviar por correo",
    pickFirst: "Elija primero la propiedad que le interesa.",
    mailFallback: "Si su aplicación de correo no se abre, escríbanos a",
    copyMessage: "Copiar el mensaje",
    copied: "Mensaje copiado",
    sendingTo: "Destinatario",
    subject: "Consulta de disponibilidad — Villas Les Étoiles",
    greeting: "Hola:",
    intro2: "Me gustaría recibir información sobre una estancia.",
    aboutProperty: (name: string, place: string) =>
      `Hola, me gustaría recibir información sobre ${name} en ${place}.`,
  },
  footer: {
    tagline: "Casas privadas en Marrakech, Megève y Bali",
    properties: "Propiedades",
    contacts: "Contactos",
    photoCredit: "Fotografía",
    rights: "Todos los derechos reservados.",
  },
  langName: { fr: "Français", en: "English", es: "Español" },
};

export const DICT: Record<Locale, Dict> = { fr, en, es };
export const t = (locale: Locale) => DICT[locale];
