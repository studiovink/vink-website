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
  promise: "Cada propiedad que representamos se comunica con el mismo nivel de exigencia que una marca de lujo.",
  metaDescription:
    "Fotografía, video, dron, contenido y páginas web para hoteles, rentas vacacionales, propiedades, terrenos y yates en Los Cabos y Guadalajara.",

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

  segments: {
    label: "¿Para quién es NUMA?",
    title: "Para quienes tienen algo que vale la pena mostrar.",
    items: [
      {
        key: "hotels",
        title: "Hoteles y resorts",
        text: "Contenido para atraer reservas directas y fortalecer la presencia de tu hotel en la zona hotelera.",
        produce: ["Fotografía de habitaciones y amenidades", "Video de experiencia", "Contenido para redes"],
        media: "numa.segment.hotels" as AssetId,
      },
      {
        key: "vacation",
        title: "Airbnb y rentas vacacionales",
        text: "Imágenes que hacen destacar tu anuncio y transmiten cómo se vive la estancia.",
        produce: ["Fotos para Airbnb y Booking", "Reels de la propiedad", "Página de reservas"],
        media: "numa.segment.vacation" as AssetId,
      },
      {
        key: "sale",
        title: "Propiedades en venta y renta",
        text: "Casas, departamentos y residencias presentadas con la calidad que esperan los compradores.",
        produce: ["Fotografía y video", "Recorrido cinematográfico", "Ficha web de la propiedad"],
        media: "numa.segment.sale" as AssetId,
      },
      {
        key: "land",
        title: "Terrenos y desarrollos",
        text: "Vistas aéreas y contenido que comunican ubicación, dimensiones y potencial.",
        produce: ["Tomas con dron", "Video de ubicación", "Landing del desarrollo"],
        media: "numa.segment.land" as AssetId,
      },
      {
        key: "yachts",
        title: "Yates y experiencias náuticas",
        text: "Contenido para empresas de yates, barcos y tours que se promocionan en la zona hotelera.",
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
        text: "Propiedades frente al mar, hoteles y resorts, rentas vacacionales, villas, terrenos y experiencias náuticas en la zona hotelera, para compradores y huéspedes nacionales e internacionales.",
        tags: ["Frente al mar", "Hoteles y resorts", "Rentas vacacionales", "Yates"],
        media: "numa.market.cabos" as AssetId,
        /** Zonas que se muestran como tira de fotos debajo del mercado. */
        zones: [
          { key: "cabo-san-lucas", name: "Cabo San Lucas", kind: { es: "Villas frente al mar", en: "Beachfront villas" }, media: "numa.zone.cabo-san-lucas" as AssetId },
          { key: "corredor", name: "Corredor turístico", kind: { es: "Hoteles y resorts", en: "Hotels & resorts" }, media: "numa.zone.corredor" as AssetId },
          { key: "san-jose", name: "San José del Cabo", kind: { es: "Marina y yates", en: "Marina & yachts" }, media: "numa.zone.san-jose" as AssetId },
        ],
      },
      {
        key: "gdl",
        name: "Guadalajara",
        region: "Jalisco",
        /* PENDIENTE DE CONFIRMAR: rango de precio del segmento (se habló de 2–10 o 3–10 millones de pesos). */
        text: "Propiedades residenciales de 3 a 10 millones de pesos: casas y departamentos en las zonas de mayor plusvalía, presentadas para compradores que buscan calidad.",
        tags: ["Residencial", "Venta y renta", "3 a 10 MDP"],
        media: "numa.market.gdl" as AssetId,
        zones: [
          { key: "colinas-san-javier", name: "Colinas de San Javier", kind: { es: "Casas", en: "Homes" }, media: "numa.zone.colinas-san-javier" as AssetId },
          { key: "santa-anita", name: "Bosques de Santa Anita", kind: { es: "Casas en coto", en: "Gated homes" }, media: "numa.zone.santa-anita" as AssetId },
          { key: "providencia", name: "Providencia", kind: { es: "Departamentos", en: "Apartments" }, media: "numa.zone.providencia" as AssetId },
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
        text: "Interiores, exteriores, amenidades y detalles con iluminación, composición y edición profesional.",
      },
      {
        title: "Cinematic Tours",
        subtitle: "Video y recorridos",
        text: "Recorridos cinematográficos que transmiten el espacio, la luz y el estilo de vida de la propiedad.",
      },
      {
        title: "Drone & Aerial",
        subtitle: "Tomas aéreas",
        text: "Vistas aéreas de propiedades, terrenos, desarrollos, costa y embarcaciones, sujetas a condiciones climáticas, seguridad y permisos aplicables.",
      },
      {
        title: "Virtual Staging",
        subtitle: "Ambientación digital",
        text: "Ambientamos espacios vacíos con mobiliario y decoración digital, sin alterar la arquitectura real. Las imágenes ambientadas se identifican como tales.",
      },
      {
        title: "Social Content & Reels",
        subtitle: "Contenido para redes",
        text: "Reels, carruseles y publicaciones para Instagram, TikTok y Facebook que muestran cada propiedad de forma atractiva.",
      },
      {
        title: "Meta Ads",
        subtitle: "Campañas para generar prospectos",
        text: "Campañas en Facebook e Instagram dirigidas a compradores, inquilinos o huéspedes. El presupuesto publicitario es independiente.",
      },
      {
        title: "Listing Pages & Catalogs",
        subtitle: "Páginas de propiedad y catálogos",
        text: "Una página para cada propiedad o un catálogo digital con fotos, video, ubicación y contacto directo por WhatsApp.",
      },
      {
        title: "Brand Identity",
        subtitle: "Identidad para desarrollos y hoteles",
        text: "Nombre visual, logotipo y aplicaciones para desarrollos, hoteles, rentas y empresas náuticas.",
      },
    ],
  },





  contact: {
    label: "Let's list it",
    title: ["¿Tienes una propiedad", "que merece ser vista?"],
    text: "Cuéntanos qué quieres promocionar: un hotel, una renta, una propiedad, un terreno o un yate. Te preparamos una propuesta a la medida.",
  },
};

type Numa = typeof es;

const en: Numa = {
  ...es,
  endorsement: "A sub-brand of VINK Creative Studio",
  promise: "Every property we represent is communicated with the same standard as a luxury brand.",
  metaDescription:
    "Photography, video, drone, content and websites for hotels, vacation rentals, properties, land and yachts in Los Cabos and Guadalajara.",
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
  segments: {
    label: "Who is NUMA for?",
    title: "For those who have something worth showing.",
    items: [
      {
        ...es.segments.items[0],
        title: "Hotels & resorts",
        text: "Content that drives direct bookings and strengthens your hotel's presence in the hotel zone.",
        produce: ["Room and amenity photography", "Experience video", "Social content"],
      },
      {
        ...es.segments.items[1],
        title: "Airbnb & vacation rentals",
        text: "Images that make your listing stand out and convey what staying there feels like.",
        produce: ["Photos for Airbnb and Booking", "Property reels", "Booking page"],
      },
      {
        ...es.segments.items[2],
        title: "Properties for sale & rent",
        text: "Houses, apartments and residences presented with the quality buyers expect.",
        produce: ["Photo and video", "Cinematic walkthrough", "Property web page"],
      },
      {
        ...es.segments.items[3],
        title: "Land & developments",
        text: "Aerial views and content that communicate location, size and potential.",
        produce: ["Drone shots", "Location video", "Development landing page"],
      },
      {
        ...es.segments.items[4],
        title: "Yachts & nautical experiences",
        text: "Content for yacht, boat and tour companies promoting themselves in the hotel zone.",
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
        text: "Beachfront properties, hotels and resorts, vacation rentals, villas, land and nautical experiences in the hotel zone, for national and international buyers and guests.",
        tags: ["Beachfront", "Hotels & resorts", "Vacation rentals", "Yachts"],
      },
      {
        ...es.markets.items[1],
        text: "Residential properties from 3 to 10 million pesos: houses and apartments in the most sought-after areas, presented for buyers who look for quality.",
        tags: ["Residential", "Sale & rent", "3–10M MXN"],
      },
    ],
  },
  services: {
    label: "What we do",
    title: "What we do for your property",
    items: [
      { title: "Real Estate Photography", subtitle: "Professional photography", text: "Interiors, exteriors, amenities and details with professional lighting, composition and editing." },
      { title: "Cinematic Tours", subtitle: "Video & walkthroughs", text: "Cinematic walkthroughs that convey the space, the light and the lifestyle of the property." },
      { title: "Drone & Aerial", subtitle: "Aerial shots", text: "Aerial views of properties, land, developments, coastline and vessels, subject to weather, safety and applicable permits." },
      { title: "Virtual Staging", subtitle: "Digital staging", text: "We furnish empty spaces with digital furniture and decor, without altering the real architecture. Staged images are labeled as such." },
      { title: "Social Content & Reels", subtitle: "Social content", text: "Reels, carousels and posts for Instagram, TikTok and Facebook that show every property attractively." },
      { title: "Meta Ads", subtitle: "Lead-generation campaigns", text: "Facebook and Instagram campaigns aimed at buyers, tenants or guests. The ad budget is separate." },
      { title: "Listing Pages & Catalogs", subtitle: "Property pages & catalogs", text: "A page for each property or a digital catalog with photos, video, location and direct WhatsApp contact." },
      { title: "Brand Identity", subtitle: "Identity for developments & hotels", text: "Visual name, logo and applications for developments, hotels, rentals and nautical companies." },
    ],
  },
  contact: {
    label: "Let's list it",
    title: ["Do you have a property", "that deserves to be seen?"],
    text: "Tell us what you want to promote: a hotel, a rental, a property, land or a yacht. We'll prepare a tailored proposal.",
  },
};

export const numaContent = (lang: Lang): Numa => (lang === "en" ? en : es);
/** Datos que no cambian con el idioma. */
export const numa = es;
