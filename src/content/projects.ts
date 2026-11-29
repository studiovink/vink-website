import type { L } from "@/lib/i18n";
import type { AssetId } from "./assets";
import type { ServiceSlug } from "./site";

/*
 * PROYECTOS DEL PORTAFOLIO
 *
 * Todos los proyectos actuales son conceptos creados por VINK (marcas e
 * imágenes desarrolladas por el estudio, varias con IA). Por eso llevan
 * `isConcept: true` y se muestran con la etiqueta "Proyecto conceptual".
 * Un proyecto de cliente real necesita `publishAuthorized: true`.
 *
 * Para agregar un proyecto: registra sus imágenes/videos en assets.ts
 * (sección "Portafolio") y añade un objeto a `projects`.
 */

export type ProductionType =
  | "ai-product-photography"
  | "ai-commercial-film"
  | "hybrid"
  | "campaign"
  | "on-location";

export const productionTypeLabels: Record<ProductionType, L> = {
  "ai-product-photography": { es: "Fotografía IA", en: "AI photography" },
  "ai-commercial-film": { es: "Comerciales", en: "Commercials" },
  hybrid: { es: "Híbrido", en: "Hybrid" },
  campaign: { es: "Campañas", en: "Campaigns" },
  "on-location": { es: "Foto, video y dron", en: "Photo, video & drone" },
};

export type Project = {
  slug: string;
  title: string;
  /** Nombre del cliente, o null si es un proyecto propio/conceptual. */
  client: string | null;
  categories: ServiceSlug[];
  productionTypes?: ProductionType[];
  isConcept: boolean;
  summary: L;
  whatWeDid: L<string[]>;
  concept: L;
  cover: AssetId;
  /** Clip corto sin audio que se reproduce al pasar el cursor. */
  previewVideo?: AssetId;
  gallery: AssetId[];
  beforeAfter?: { before: AssetId; after: AssetId };
  links?: { label: L; url: string }[];
  /** Sitio navegable incluido en /public/examples (proyectos web). */
  live?: string;
  featured: boolean;
  order: number;
  status: "draft" | "published";
  /** Obligatorio para proyectos de clientes. */
  publishAuthorized: boolean;
};

const concept = { client: null, isConcept: true, status: "published", publishAuthorized: false } as const;

export const projects: Project[] = [
  {
    ...concept,
    slug: "vela",
    title: "VELA",
    categories: ["branding", "creative-studio"],
    productionTypes: ["ai-product-photography", "ai-commercial-film", "campaign"],
    summary: {
      es: "Identidad y campaña visual para una soda natural sin azúcar.",
      en: "Identity and visual campaign for a natural, sugar-free soda.",
    },
    concept: {
      es: "Una marca fresca y directa: tipografía condensada en azul profundo, etiqueta crema y un acento rosa para el sabor. La campaña lleva la lata a la playa, al hielo y al día a día, con fotografía y video producidos con IA.",
      en: "A fresh, direct brand: condensed deep-blue type, a cream label and a pink accent for the flavor. The campaign takes the can to the beach, the ice bucket and everyday life, with AI-produced photography and video.",
    },
    whatWeDid: {
      es: ["Identidad visual", "Diseño de empaque", "Fotografía de producto con IA", "Video para redes"],
      en: ["Visual identity", "Packaging design", "AI product photography", "Social video"],
    },
    cover: "project.vela.07",
    previewVideo: "project.vela.03",
    gallery: ["project.vela.01", "project.vela.06", "project.vela.04", "project.vela.05", "project.vela.02", "project.vela.03"],
    featured: true,
    order: 1,
  },
  {
    ...concept,
    slug: "olma",
    title: "Olma",
    categories: ["branding", "creative-studio"],
    productionTypes: ["ai-product-photography", "ai-commercial-film"],
    summary: {
      es: "Identidad y fotografía de producto para una marca de cuidado de la piel.",
      en: "Identity and product photography for a skincare brand.",
    },
    concept: {
      es: "Olma vive en la luz: frasco de vidrio esmerilado, tapa vino y una tipografía serif cálida. Exploramos luz natural, sombras y contraluces para que el producto se sienta honesto y cercano.",
      en: "Olma lives in the light: a frosted glass bottle, a wine-colored cap and warm serif type. We explored natural light, shadows and backlight so the product feels honest and close.",
    },
    whatWeDid: {
      es: ["Identidad visual", "Diseño de empaque", "Fotografía de producto con IA", "Video de producto"],
      en: ["Visual identity", "Packaging design", "AI product photography", "Product video"],
    },
    cover: "project.olma.05",
    previewVideo: "project.olma.03",
    gallery: ["project.olma.01", "project.olma.03", "project.olma.02", "project.olma.04"],
    featured: true,
    order: 2,
  },
  {
    ...concept,
    slug: "the-sunday-club",
    title: "The Sunday Club",
    categories: ["branding", "creative-studio"],
    productionTypes: ["ai-product-photography", "campaign"],
    summary: {
      es: "Branding y campaña para una marca de gorras con espíritu de club deportivo.",
      en: "Branding and campaign for a cap brand with a sports-club spirit.",
    },
    concept: {
      es: "Tres líneas —tenis, vela y carreras— con bordados en letra script y colores de club. La campaña mezcla editorial de moda, producto y escenas cotidianas.",
      en: "Three lines —tennis, sailing and racing— with script embroidery and club colors. The campaign mixes fashion editorial, product and everyday scenes.",
    },
    whatWeDid: {
      es: ["Identidad visual", "Diseño de producto", "Campaña editorial con IA", "Video de producto"],
      en: ["Visual identity", "Product design", "AI editorial campaign", "Product video"],
    },
    cover: "project.sunday.05",
    previewVideo: "project.sunday.01",
    gallery: ["project.sunday.04", "project.sunday.03", "project.sunday.02", "project.sunday.01"],
    featured: true,
    order: 3,
  },
  {
    ...concept,
    slug: "ruido",
    title: "RUIDO",
    categories: ["branding", "creative-studio", "social-content"],
    productionTypes: ["ai-product-photography", "campaign"],
    summary: {
      es: "Empaque y campaña para una marca de papas crujientes.",
      en: "Packaging and campaign for a crunchy potato-chip brand.",
    },
    concept: {
      es: "Letras gigantes que hacen ruido en el anaquel, sobre un vino intenso. Fotografía de producto, escenas de estilo de vida y un video estilo UGC pensado para redes.",
      en: "Giant letters that make noise on the shelf, over an intense wine color. Product photography, lifestyle scenes and a UGC-style video made for social.",
    },
    whatWeDid: {
      es: ["Diseño de empaque", "Fotografía de producto con IA", "Contenido para redes"],
      en: ["Packaging design", "AI product photography", "Social content"],
    },
    cover: "project.ruido.05",
    previewVideo: "project.ruido.06",
    gallery: ["project.ruido.03", "project.ruido.06", "project.ruido.04"],
    featured: false,
    order: 4,
  },
  {
    ...concept,
    slug: "fuso",
    title: "FUSO",
    categories: ["web-studio"],
    summary: {
      es: "Sitio web para un restaurante de pasta y aperitivo.",
      en: "Website for a pasta and aperitivo restaurant.",
    },
    concept: {
      es: "Berenjena, mantequilla y lavanda con tipografía condensada. Carta destacada, galería del lugar y el botón para solicitar mesa siempre a la mano, en computadora y celular.",
      en: "Aubergine, butter and lavender with condensed type. A featured menu, a gallery of the space and the book-a-table button always at hand, on desktop and mobile.",
    },
    whatWeDid: {
      es: ["Diseño web", "Desarrollo", "Versión móvil", "Imágenes con IA"],
      en: ["Web design", "Development", "Mobile version", "AI imagery"],
    },
    cover: "project.fuso.desktop-0",
    live: "/examples/fuso/index.html",
    gallery: ["project.fuso.desktop-1", "project.fuso.desktop-2", "project.fuso.mobile", "project.fuso.desktop-3"],
    featured: true,
    order: 5,
  },
  {
    ...concept,
    slug: "clara",
    title: "CLARA",
    categories: ["web-studio"],
    summary: {
      es: "Sitio web para un centro de salud integral.",
      en: "Website for an integrative health center.",
    },
    concept: {
      es: "Una experiencia serena: tipografía ligera, azul petróleo y un estetoscopio que responde al cursor. Incluye selector de áreas de cuidado y solicitud de cita por WhatsApp.",
      en: "A calm experience: light type, petrol blue and a stethoscope that responds to the cursor. It includes a care-area selector and appointment requests via WhatsApp.",
    },
    whatWeDid: {
      es: ["Diseño web", "Desarrollo", "Interacciones", "Imágenes con IA"],
      en: ["Web design", "Development", "Interactions", "AI imagery"],
    },
    cover: "project.clara.desktop-0",
    live: "/examples/clara/index.html",
    gallery: ["project.clara.desktop-1", "project.clara.mobile", "project.clara.desktop-2", "project.clara.desktop-3"],
    featured: false,
    order: 6,
  },
  {
    ...concept,
    slug: "mozvar",
    title: "MOZVAR",
    categories: ["web-studio"],
    summary: {
      es: "Sitio web para un despacho legal.",
      en: "Website for a law firm.",
    },
    concept: {
      es: "Sobrio y editorial: fotografía cálida en tonos oscuros, tipografía limpia y una estructura clara de servicios, método y preguntas frecuentes.",
      en: "Sober and editorial: warm, dark-toned photography, clean type and a clear structure of services, method and FAQs.",
    },
    whatWeDid: {
      es: ["Diseño web", "Desarrollo", "Versión móvil", "Imágenes con IA"],
      en: ["Web design", "Development", "Mobile version", "AI imagery"],
    },
    cover: "project.mozvar.desktop-0",
    live: "/examples/mozvar/index.html",
    gallery: ["project.mozvar.desktop-1", "project.mozvar.desktop-2", "project.mozvar.mobile", "project.mozvar.desktop-3"],
    featured: false,
    order: 7,
  },
  {
    ...concept,
    slug: "numa-private-residences",
    title: "NUMA Private Residences",
    categories: ["web-studio"],
    summary: {
      es: "Sitio web de residencias de lujo en Los Cabos y Punta Mita.",
      en: "Website for luxury residences in Los Cabos and Punta Mita.",
    },
    concept: {
      es: "Una colección para recorrer espacio por espacio: fachada, sala, recámara, baño y terraza de cada casa, con fichas por residencia. Hecho por VINK para su submarca NUMA Real Estate.",
      en: "A collection to explore space by space: facade, living room, bedroom, bathroom and terrace of each home, with a page per residence. Made by VINK for its sub-brand NUMA Real Estate.",
    },
    whatWeDid: {
      es: ["Diseño web", "Desarrollo", "Fichas de propiedad", "Imágenes con IA"],
      en: ["Web design", "Development", "Property pages", "AI imagery"],
    },
    cover: "project.numa-residences.desktop-0",
    live: "/examples/numa/index.html",
    gallery: ["project.numa-residences.desktop-1", "project.numa-residences.mobile", "project.numa-residences.desktop-2", "project.numa-residences.desktop-3"],
    links: [{ label: { es: "Conoce NUMA Real Estate", en: "Discover NUMA Real Estate" }, url: "/numa-real-estate" }],
    featured: false,
    order: 7.5,
  },
  {
    ...concept,
    slug: "zunvo",
    title: "ZUNVO",
    categories: ["branding", "creative-studio"],
    productionTypes: ["ai-commercial-film"],
    summary: {
      es: "Empaque y animación de producto para un gel energético.",
      en: "Packaging and product animation for an energy gel.",
    },
    concept: {
      es: "Un empaque limpio con acento morado para el sabor frutos rojos, presentado en una animación de producto para redes.",
      en: "A clean pouch with a purple accent for the berry flavor, presented in a product animation for social.",
    },
    whatWeDid: {
      es: ["Diseño de empaque", "Animación de producto con IA"],
      en: ["Packaging design", "AI product animation"],
    },
    cover: "project.zunvo.07",
    gallery: ["project.zunvo.07"],
    featured: false,
    order: 8,
  },
];

export const publishedProjects = projects
  .filter((p) => p.status === "published" && (p.isConcept || p.publishAuthorized))
  .sort((a, b) => a.order - b.order);

/** Proyectos visibles en el sitio. */
export const visibleProjects: Project[] = publishedProjects;

export function getProject(slug: string) {
  return visibleProjects.find((p) => p.slug === slug);
}
