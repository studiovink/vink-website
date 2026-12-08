import type { Lang } from "@/lib/i18n";
import type { AssetId } from "./assets";
import type { ServiceSlug } from "./site";

/*
 * Las cuatro especialidades de VINK (puntos 5–8 del documento maestro).
 * Sin paquetes con nombre ni precios públicos: cada proyecto se cotiza.
 */

export type Specialty = {
  slug: ServiceSlug;
  name: string;
  short: string;
  tagline: string;
  /** Texto corto para la lista "¿Qué podemos crear?" de Home. */
  description: string;
  offerings: string[];
  /** Cómo se contrata. */
  engagement: string;
  cta: string;
  image: AssetId;
  addOn?: { name: string; note: string };
};

export const specialtiesDetail: Specialty[] = [
  {
    slug: "creative-studio",
    name: "VINK Creative Studio",
    short: "Creative Studio",
    tagline: "Producción visual que lleva las ideas más lejos.",
    description:
      "Fotografía comercial, videos publicitarios, contenido híbrido y campañas visuales que combinan dirección creativa con herramientas de producción avanzadas.",
    offerings: [
      "Fotografía de producto con IA",
      "Comerciales con IA",
      "Producción híbrida",
      "Campañas creativas",
      "Foto y video en locación",
    ],
    engagement: "Por proyecto",
    cta: "Cotizar una producción",
    image: "services.creative-studio",
  },
  {
    slug: "branding",
    name: "VINK Branding",
    short: "Branding",
    tagline: "Marcas con identidad, personalidad y propósito.",
    description:
      "Creamos y transformamos identidades visuales para que cada marca tenga una personalidad clara, reconocible y coherente.",
    offerings: ["Brand Identity — Identidad visual", "Brand Applications — Aplicaciones de marca"],
    engagement: "Por proyecto",
    cta: "Crear mi marca",
    image: "services.branding",
  },
  {
    slug: "web-studio",
    name: "VINK Web Studio",
    short: "Web Studio",
    tagline: "Experiencias digitales que combinan diseño y funcionalidad.",
    description:
      "Diseñamos experiencias digitales atractivas y funcionales, desde landing pages hasta sitios web completos.",
    offerings: ["Landing pages", "Páginas web empresariales", "Catálogos digitales"],
    engagement: "Por proyecto",
    cta: "Crear mi página web",
    image: "services.web-studio",
  },
  {
    slug: "social-content",
    name: "VINK Social & Content",
    short: "Social & Content",
    tagline: "No se trata de publicar más. Se trata de comunicar mejor.",
    description:
      "Tu marca tiene algo que contar. Nosotros te ayudamos a comunicarlo mes a mes, con una propuesta mensual personalizada.",
    offerings: [
      "Estrategia de contenido",
      "Creación de contenido",
      "Foto y video",
      "Redacción y publicación",
      "Análisis y mejora",
    ],
    engagement: "Mensual personalizado",
    cta: "Hablemos de tu marca",
    image: "services.social-content",
    addOn: {
      name: "Publicidad en Meta, TikTok y Google",
      note: "Servicio adicional opcional. Cotización y presupuesto publicitario independientes.",
    },
  },
];

const specialtiesDetailEn: Specialty[] = [
  {
    ...specialtiesDetail[0],
    offerings: ["AI Product Photography", "AI Commercial Films", "Hybrid Production", "Creative Campaigns", "On-Location Photo & Video"],
    tagline: "Visual production that takes ideas further.",
    description:
      "Commercial photography, ad videos, hybrid content and visual campaigns that combine creative direction with advanced production tools.",
    engagement: "Per project",
    cta: "Quote a production",
  },
  {
    ...specialtiesDetail[1],
    tagline: "Brands with identity, personality and purpose.",
    description: "We create and transform visual identities so every brand has a clear, recognizable and consistent personality.",
    offerings: ["Brand Identity", "Brand Applications"],
    engagement: "Per project",
    cta: "Create my brand",
  },
  {
    ...specialtiesDetail[2],
    offerings: ["Landing Pages", "Business Websites", "Digital Catalogs"],
    tagline: "Digital experiences that combine design and functionality.",
    description: "We design attractive, functional digital experiences, from landing pages to complete websites.",
    engagement: "Per project",
    cta: "Build my website",
  },
  {
    ...specialtiesDetail[3],
    offerings: ["Content Strategy", "Content Creation", "Photo & Video Content", "Copywriting & Publishing", "Performance & Optimization"],
    tagline: "It's not about posting more. It's about communicating better.",
    description:
      "Your brand has something to say. We help you say it month after month, with a custom monthly proposal.",
    engagement: "Custom monthly plan",
    cta: "Let's talk about your brand",
    addOn: {
      name: "Meta, TikTok & Google Ads",
      note: "Optional add-on service. Quote and ad budget are separate.",
    },
  },
];

export const getSpecialtiesDetail = (lang: Lang) => (lang === "en" ? specialtiesDetailEn : specialtiesDetail);
