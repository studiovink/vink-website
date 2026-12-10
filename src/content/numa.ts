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
    "Fotografía, video, dron, renders 3D, contenido, publicidad y páginas web para hoteles, rentas vacacionales, propiedades, terrenos y yates en Los Cabos y Guadalajara. También te ayudamos a vender tu propiedad.",

  hero: {
    eyebrow: "Bienes raíces · Hotelería · Yates",
    statement: "Propiedades que se ven tan extraordinarias como son.",
    sub: "Marketing visual para hoteles, rentas vacacionales, propiedades en venta y renta, terrenos y yates en Los Cabos y Guadalajara.",
    media: "numa.hero" as AssetId,
  },


  about: {
    label: "Nosotros",
    statement:
      "NUMA es marketing inmobiliario: comunicamos propiedades con la misma exigencia que una marca de lujo o una revista de arquitectura.",
    text: "Dirección de arte editorial, fotografía, video y estrategia comercial para desarrolladores, asesores, inversionistas, hoteles y empresas náuticas en Los Cabos y Guadalajara.",
  },

  /** Renders: va junto a "About us", con la planta 3D como foto. */
  renders: {
    label: "Renders 3D",
    title: "También hacemos renders.",
    text: "Para proyectos en planos o en construcción: trabajamos con AutoCAD y los planos de arquitectos e ingenieros para crear renders y plantas 3D con calidad de revista, a un precio más accesible.",
    caption: "Render 3D · Planta amueblada",
    media: "numa.render" as AssetId,
  },

  /** Videos verticales que muestran el tipo de producción de NUMA. */
  films: {
    label: "Recorridos y anuncios",
    title: "La producción que nos gusta hacer.",
    text: "Recorridos cortos y anuncios con voceros en español o inglés: ritmo, luz natural y subtítulos, listos para reels y campañas.",
    items: [
      { key: "magnolia-navidad", title: "Puerta Magnolia · Anuncio de Navidad", media: "numa.magnolia.navidad" as AssetId },
      { key: "ad-gdl", title: "Anuncio en español · Guadalajara", media: "numa.ad.gdl" as AssetId },
      { key: "bosque", title: "Casa en el bosque", media: "numa.film.bosque" as AssetId },
      { key: "magnolia-tres", title: "Puerta Magnolia · 3 cosas al ver una casa", media: "numa.magnolia.tres" as AssetId },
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
        produce: ["Tomas con dron", "Video de ubicación", "Página web del desarrollo"],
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
    label: "Mercados",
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
    label: "Servicios",
    title: "Lo que hacemos por tu propiedad",
    items: [
      {
        title: "Fotografía inmobiliaria",
        subtitle: "Interiores, exteriores y amenidades",
        text: "Fotos con luz y encuadres que muestran cada espacio en su mejor momento, listas para portales, redes y anuncios.",
      },
      {
        title: "Video y recorridos",
        subtitle: "Recorridos cinematográficos",
        text: "Recorridos que transmiten espacio, luz y ritmo: en horizontal para tu página web y en vertical para reels.",
      },
      {
        title: "Dron y tomas aéreas",
        subtitle: "Ubicación y entorno",
        text: "Muestran la ubicación, el entorno y el tamaño de la propiedad. Sujetas a clima y permisos.",
      },
      {
        title: "Amueblado virtual",
        subtitle: "Para propiedades ya construidas y vacías",
        text: "Amueblamos digitalmente las fotos de espacios reales vacíos para que el comprador imagine cómo se vive. No altera la arquitectura y siempre se indica que es ambientación digital.",
      },
      {
        title: "Renders 3D",
        subtitle: "Para proyectos en planos o en construcción",
        text: "Creamos imágenes y plantas 3D de espacios que todavía no existen, a partir de AutoCAD y los planos de arquitectos e ingenieros. Calidad de revista, a un precio más accesible.",
      },
      {
        title: "Contenido para redes",
        subtitle: "Reels, publicaciones y anuncios con vocero",
        text: "Contenido para Instagram y TikTok: reels, carruseles y anuncios con vocero en español o inglés.",
      },
      {
        title: "Publicidad digital",
        subtitle: "Meta Ads, TikTok Ads y Google Ads",
        text: "Campañas en Facebook, Instagram, TikTok y Google para atraer compradores, inquilinos o huéspedes. La inversión en pauta se cotiza aparte.",
      },
      {
        title: "Páginas de propiedad y catálogos",
        subtitle: "Con botón directo a WhatsApp",
        text: "Una página web por propiedad o un catálogo con varias, con fotos, video, ubicación y botón directo a WhatsApp.",
      },
      {
        title: "Identidad de marca",
        subtitle: "Para desarrollos y hoteles",
        text: "Logotipo e identidad visual para desarrollos inmobiliarios y hoteles.",
      },
      {
        title: "Asesoría y venta",
        subtitle: "Asesores inmobiliarios",
        text: "No solo hacemos el marketing: nuestros asesores promueven tu propiedad y te acompañan hasta venderla.",
      },
    ],
  },

  /** Asesoría inmobiliaria: además del marketing, asesores que venden la propiedad. */
  sales: {
    label: "Asesoría inmobiliaria",
    title: "También vendemos tu propiedad.",
    text: "No solo nos encargamos del marketing: contamos con asesores inmobiliarios que promueven tu propiedad y te acompañan en todo el proceso hasta venderla.",
    cta: "Quiero vender mi propiedad",
  },

  contact: {
    label: "Hablemos",
    title: ["¿Tienes una propiedad", "que merece ser vista?"],
    text: "Cuéntanos qué quieres promocionar o vender.",
  },
};

type Numa = typeof es;

const en: Numa = {
  ...es,
  endorsement: "A sub-brand of VINK Creative Studio",
  promise: "Every property, presented like a luxury brand.",
  metaDescription:
    "Photography, video, drone, 3D renders, content, advertising and websites for hotels, vacation rentals, properties, land and yachts in Los Cabos and Guadalajara. We can also help you sell your property.",
  hero: {
    ...es.hero,
    eyebrow: "Real estate · Hospitality · Yachts",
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
    label: "3D Renders",
    title: "We also create renders.",
    text: "For off-plan or under-construction projects: we work from AutoCAD files and your architects' and engineers' plans to create magazine-quality renders and 3D floor plans at a more accessible price.",
    caption: "3D render · Furnished floor plan",
  },
  films: {
    ...es.films,
    label: "Flash tours & ads",
    title: "The kind of production we love to make.",
    text: "Short walkthroughs and spokesperson ads in Spanish or English: rhythm, natural light and captions, ready for reels and campaigns.",
    items: [
      { ...es.films.items[0], title: "Puerta Magnolia · Christmas ad" },
      { ...es.films.items[1], title: "Ad in Spanish · Guadalajara" },
      { ...es.films.items[2], title: "House in the forest" },
      { ...es.films.items[3], title: "Puerta Magnolia · 3 things to check in a house" },
      { ...es.films.items[4], title: "Ad in English · Los Cabos" },
      { ...es.films.items[5], title: "House in Los Cabos" },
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
        produce: ["Drone shots", "Location video", "Development website"],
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
      { title: "Real Estate Photography", subtitle: "Interiors, exteriors & amenities", text: "Light and framing that show every space at its best, ready for listings, social media and ads." },
      { title: "Video & Walkthroughs", subtitle: "Cinematic tours", text: "Walkthroughs that convey space, light and rhythm: horizontal for your website, vertical for reels." },
      { title: "Drone & Aerial", subtitle: "Location & surroundings", text: "Shows the location, surroundings and size of the property. Subject to weather and permits." },
      { title: "Virtual Staging", subtitle: "For built, empty properties", text: "We digitally furnish photos of real empty rooms so buyers can picture living there. It doesn't alter the architecture and is always labeled as digital staging." },
      { title: "3D Renders", subtitle: "For off-plan or under-construction projects", text: "We create images and 3D floor plans of spaces that don't exist yet, from AutoCAD files and your architects' and engineers' plans. Magazine quality, at a more accessible price." },
      { title: "Social Content", subtitle: "Reels, posts & spokesperson ads", text: "Content for Instagram and TikTok: reels, carousels and spokesperson ads in Spanish or English." },
      { title: "Digital Advertising", subtitle: "Meta Ads, TikTok Ads & Google Ads", text: "Campaigns on Facebook, Instagram, TikTok and Google to attract buyers, tenants or guests. Ad spend is quoted separately." },
      { title: "Listing Pages & Catalogs", subtitle: "With a direct WhatsApp button", text: "A web page per property or a catalog of several, with photos, video, location and a direct WhatsApp button." },
      { title: "Brand Identity", subtitle: "For developments & hotels", text: "Logo and visual identity for real estate developments and hotels." },
      { title: "Sales Advisory", subtitle: "Real estate agents", text: "We don't just do the marketing: our agents promote your property and guide you until it sells." },
    ],
  },
  sales: {
    label: "Real estate advisory",
    title: "We can also sell your property.",
    text: "We don't just handle the marketing: our real estate agents promote your property and guide you through the whole process until it sells.",
    cta: "I want to sell my property",
  },
  contact: {
    label: "Let's talk",
    title: ["Do you have a property", "that deserves to be seen?"],
    text: "Tell us what you want to promote or sell.",
  },
};

export const numaContent = (lang: Lang): Numa => (lang === "en" ? en : es);
/** Datos que no cambian con el idioma. */
export const numa = es;
