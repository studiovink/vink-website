import type { Lang } from "@/lib/i18n";
import type { AssetId } from "./assets";

/*
 * NUMA Real Estate — submarca de VINK Creative Studio para marketing
 * inmobiliario y turístico (Los Cabos y Guadalajara).
 *
 * Los colores de NUMA se cambian en src/app/globals.css (tokens --color-numa-*).
 * El logo se agrega como archivo: public/media/numa/numa-logo-white.svg (o .png)
 * y numa-logo-black.svg (o .png). Mientras no existan se muestra el nombre en texto.
 */

const es = {
  name: "NUMA Real Estate",
  short: "NUMA",
  href: "/numa-real-estate",
  endorsement: "Una submarca de VINK Creative Studio",
  /** Promesa de marca (Manual de Identidad NUMA, 1.5). */
  promise: "Cada propiedad, presentada como una marca de lujo.",
  metaDescription:
    "Fotografía, video, dron, renders 3D, contenido y páginas web para hoteles, rentas vacacionales, propiedades, terrenos y yates en Los Cabos y Guadalajara.",

  hero: {
    eyebrow: "Real estate · Hospitality · Yachts",
    statement: "Propiedades que se ven tan extraordinarias como son.",
    sub: "Marketing visual para hoteles, rentas vacacionales, propiedades en venta y renta, terrenos y yates en Los Cabos y Guadalajara.",
    media: "numa.hero" as AssetId,
  },


  about: {
    label: "About us",
    statement:
      "NUMA es property marketing: comunicamos propiedades con la misma exigencia que una marca de lujo o una revista de arquitectura.",
    text: "Dirección de arte editorial, fotografía, video y estrategia comercial para desarrolladores, asesores, inversionistas, hoteles y empresas náuticas en Los Cabos y Guadalajara.",
  },

  /** Renders: va junto a "About us", con la planta 3D como foto. */
  renders: {
    label: "3D Renders",
    title: "También hacemos renders.",
    text: "Trabajamos con AutoCAD y los planos de arquitectos e ingenieros para crear renders y plantas 3D con calidad de revista, a un precio más accesible.",
    caption: "Render 3D · Planta amueblada",
    media: "numa.render" as AssetId,
  },

  /** Videos verticales que muestran el tipo de producción de NUMA. */
  films: {
    label: "Flash tours y anuncios",
    title: "La producción que nos gusta hacer.",
    text: "Recorridos cortos y anuncios con voceros en español o inglés: ritmo, luz natural y subtítulos, listos para reels y campañas.",
    items: [
      { key: "ad-gdl", title: "Anuncio en español · Guadalajara", media: "numa.ad.gdl" as AssetId },
      { key: "bosque", title: "Casa en el bosque", media: "numa.film.bosque" as AssetId },
      { key: "ad-cabos", title: "Anuncio en inglés · Los Cabos", media: "numa.ad.cabos" as AssetId },
      { key: "cabo", title: "Casa en Los Cabos", media: "numa.film.cabo" as AssetId },
    ],
  },

  segments: {
    label: "¿Para quién es NUMA?",
    title: "Para quienes tienen algo que vale la pena mostrar.",
    items: [
      {
        key: "hotels",
        title: "Hoteles y resorts",
        text: "Más reservas directas.",
        produce: ["Fotografía de habitaciones y amenidades", "Video de experiencia", "Contenido para redes"],
        media: "numa.segment.hotels" as AssetId,
      },
      {
        key: "vacation",
        title: "Airbnb y rentas vacacionales",
        text: "Anuncios que destacan.",
        produce: ["Fotos para Airbnb y Booking", "Reels de la propiedad", "Página de reservas"],
        media: "numa.segment.vacation" as AssetId,
      },
      {
        key: "sale",
        title: "Propiedades en venta y renta",
        text: "Casas y departamentos que se venden mejor.",
        produce: ["Fotografía y video", "Recorrido cinematográfico", "Ficha web de la propiedad"],
        media: "numa.segment.sale" as AssetId,
      },
      {
        key: "land",
        title: "Terrenos y desarrollos",
        text: "Ubicación y potencial desde el aire.",
        produce: ["Tomas con dron", "Video de ubicación", "Landing del desarrollo"],
        media: "numa.segment.land" as AssetId,
      },
      {
        key: "yachts",
        title: "Yates y experiencias náuticas",
        text: "Yates, barcos y tours.",
        produce: ["Video a bordo y aéreo", "Fotografía de la embarcación", "Campañas en redes"],
        media: "numa.segment.yachts" as AssetId,
      },
    ],
  },

  markets: {
    label: "Markets",
    title: "Dos mercados. Un mismo estándar.",
    items: [
      {
        key: "cabos",
        name: "Los Cabos",
        region: "Baja California Sur",
        text: "Frente al mar, hoteles, rentas vacacionales, terrenos y yates.",
        tags: ["Frente al mar", "Hoteles y resorts", "Rentas vacacionales", "Yates"],
        media: "numa.market.cabos" as AssetId,
        /** Zonas que se muestran como tira de fotos debajo del mercado. */
        zones: [
          { key: "san-jose", name: "San José del Cabo", kind: { es: "Marina y yates", en: "Marina & yachts" }, media: "numa.zone.san-jose" as AssetId },
          { key: "cabo-san-lucas", name: "Cabo San Lucas", kind: { es: "Villas frente al mar", en: "Beachfront villas" }, media: "numa.zone.cabo-san-lucas" as AssetId },
          { key: "corredor", name: "Corredor turístico", kind: { es: "Hoteles y resorts", en: "Hotels & resorts" }, media: "numa.zone.corredor" as AssetId },
        ],
      },
      {
        key: "gdl",
        name: "Guadalajara",
        region: "Jalisco",
        text: "Casas y departamentos en las mejores zonas.",
        tags: ["Casas", "Departamentos", "Venta y renta"],
        media: "numa.market.gdl" as AssetId,
        zones: [
          { key: "colinas-san-javier", name: "Colinas de San Javier", kind: { es: "Casas en coto", en: "Gated homes" }, media: "numa.zone.colinas-san-javier" as AssetId },
          { key: "santa-anita", name: "Bosques de Santa Anita", kind: { es: "Airbnb", en: "Airbnb" }, media: "numa.zone.santa-anita" as AssetId },
          { key: "zona-real", name: "Zona Real", kind: { es: "Departamentos", en: "Apartments" }, media: "numa.zone.zona-real" as AssetId },
        ],
      },
    ],
  },

  services: {
    label: "What we do",
    title: "Lo que hacemos por tu propiedad",
    items: [
      {
        title: "Real Estate Photography",
        subtitle: "Fotografía profesional",
        text: "Interiores, exteriores y amenidades.",
      },
      {
        title: "Cinematic Tours",
        subtitle: "Video y recorridos",
        text: "Recorridos que transmiten espacio y luz.",
      },
      {
        title: "Drone & Aerial",
        subtitle: "Tomas aéreas",
        text: "Tomas aéreas, sujetas a clima y permisos.",
      },
      {
        title: "Virtual Staging",
        subtitle: "Ambientación digital",
        text: "Amueblado digital sin alterar la arquitectura. Siempre identificado.",
      },
      {
        title: "3D Renders",
        subtitle: "Renders y plantas 3D",
        text: "Desde AutoCAD y planos de ingeniería. Calidad de revista, a un precio más accesible.",
      },
      {
        title: "Social Content & Reels",
        subtitle: "Contenido para redes",
        text: "Reels y carruseles para Instagram y TikTok.",
      },
      {
        title: "Meta Ads",
        subtitle: "Campañas para generar prospectos",
        text: "Campañas para atraer compradores. Pauta aparte.",
      },
      {
        title: "Listing Pages & Catalogs",
        subtitle: "Páginas de propiedad y catálogos",
        text: "Una página por propiedad, con WhatsApp directo.",
      },
      {
        title: "Brand Identity",
        subtitle: "Identidad para desarrollos y hoteles",
        text: "Logotipo e identidad para desarrollos y hoteles.",
      },
    ],
  },





  contact: {
    label: "Let's list it",
    title: ["¿Tienes una propiedad", "que merece ser vista?"],
    text: "Cuéntanos qué quieres promocionar.",
  },
};

type Numa = typeof es;

const en: Numa = {
  ...es,
  endorsement: "A sub-brand of VINK Creative Studio",
  promise: "Every property, presented like a luxury brand.",
  metaDescription:
    "Photography, video, drone, 3D renders, content and websites for hotels, vacation rentals, properties, land and yachts in Los Cabos and Guadalajara.",
  hero: {
    ...es.hero,
    statement: "Properties that look as extraordinary as they are.",
    sub: "Visual marketing for hotels, vacation rentals, properties for sale and rent, land and yachts in Los Cabos and Guadalajara.",
  },
  about: {
    label: "About us",
    statement:
      "NUMA is property marketing: we present properties with the same standard as a luxury brand or an architecture magazine.",
    text: "Editorial art direction, photography, video and commercial strategy for developers, agents, investors, hotels and nautical companies in Los Cabos and Guadalajara.",
  },
  renders: {
    ...es.renders,
    title: "We also create renders.",
    text: "We work from AutoCAD files and your architects' and engineers' plans to create magazine-quality renders and 3D floor plans at a more accessible price.",
    caption: "3D render · Furnished floor plan",
  },
  films: {
    ...es.films,
    label: "Flash tours & ads",
    title: "The kind of production we love to make.",
    text: "Short walkthroughs and spokesperson ads in Spanish or English: rhythm, natural light and captions, ready for reels and campaigns.",
    items: [
      { ...es.films.items[0], title: "Ad in Spanish · Guadalajara" },
      { ...es.films.items[1], title: "House in the forest" },
      { ...es.films.items[2], title: "Ad in English · Los Cabos" },
      { ...es.films.items[3], title: "House in Los Cabos" },
    ],
  },
  segments: {
    label: "Who is NUMA for?",
    title: "For those who have something worth showing.",
    items: [
      {
        ...es.segments.items[0],
        title: "Hotels & resorts",
        text: "More direct bookings.",
        produce: ["Room and amenity photography", "Experience video", "Social content"],
      },
      {
        ...es.segments.items[1],
        title: "Airbnb & vacation rentals",
        text: "Listings that stand out.",
        produce: ["Photos for Airbnb and Booking", "Property reels", "Booking page"],
      },
      {
        ...es.segments.items[2],
        title: "Properties for sale & rent",
        text: "Houses and apartments that sell better.",
        produce: ["Photo and video", "Cinematic walkthrough", "Property web page"],
      },
      {
        ...es.segments.items[3],
        title: "Land & developments",
        text: "Location and potential from above.",
        produce: ["Drone shots", "Location video", "Development landing page"],
      },
      {
        ...es.segments.items[4],
        title: "Yachts & nautical experiences",
        text: "Yachts, boats and tours.",
        produce: ["Onboard and aerial video", "Vessel photography", "Social campaigns"],
      },
    ],
  },
  markets: {
    label: "Markets",
    title: "Two markets. One standard.",
    items: [
      {
        ...es.markets.items[0],
        text: "Beachfront, hotels, vacation rentals, land and yachts.",
        tags: ["Beachfront", "Hotels & resorts", "Vacation rentals", "Yachts"],
      },
      {
        ...es.markets.items[1],
        text: "Houses and apartments in the best areas.",
        tags: ["Houses", "Apartments", "Sale & rent"],
      },
    ],
  },
  services: {
    label: "What we do",
    title: "What we do for your property",
    items: [
      { title: "Real Estate Photography", subtitle: "Professional photography", text: "Interiors, exteriors and amenities." },
      { title: "Cinematic Tours", subtitle: "Video & walkthroughs", text: "Walkthroughs that convey space and light." },
      { title: "Drone & Aerial", subtitle: "Aerial shots", text: "Aerial shots, subject to weather and permits." },
      { title: "Virtual Staging", subtitle: "Digital staging", text: "Digital furnishing without altering the architecture. Always labeled." },
      { title: "3D Renders", subtitle: "Renders & 3D floor plans", text: "From AutoCAD and engineering plans. Magazine quality, at a more accessible price." },
      { title: "Social Content & Reels", subtitle: "Social content", text: "Reels and carousels for Instagram and TikTok." },
      { title: "Meta Ads", subtitle: "Lead-generation campaigns", text: "Campaigns that attract buyers. Ad spend separate." },
      { title: "Listing Pages & Catalogs", subtitle: "Property pages & catalogs", text: "One page per property, with direct WhatsApp." },
      { title: "Brand Identity", subtitle: "Identity for developments & hotels", text: "Logo and identity for developments and hotels." },
    ],
  },
  contact: {
    label: "Let's list it",
    title: ["Do you have a property", "that deserves to be seen?"],
    text: "Tell us what you want to promote.",
  },
};

export const numaContent = (lang: Lang): Numa => (lang === "en" ? en : es);
/** Datos que no cambian con el idioma. */
export const numa = es;
