import type { L } from "@/lib/i18n";

/*
 * Datos globales del sitio. Lo marcado con `null` está pendiente:
 * los componentes ocultan automáticamente un enlace sin URL.
 */

export const site = {
  name: "VINK Creative Studio",
  shortName: "VINK",
  tagline: "Think with Vink.",
  concept: {
    es: "Ideas humanas. Posibilidades extraordinarias.",
    en: "Human ideas. Extraordinary possibilities.",
  } as L,
  description: {
    es: "Estudio creativo y digital. Creatividad, estrategia, diseño y tecnología para marcas que quieren ir más allá.",
    en: "Creative and digital studio. Creativity, strategy, design and technology for brands that want to go further.",
  } as L,
  /**
   * Dirección pública, para SEO y Open Graph (imagen al compartir el link).
   * Orden: NEXT_PUBLIC_SITE_URL si se define; si no, el dominio de producción
   * que Vercel expone solo (pasa a ser el dominio propio en cuanto se conecta).
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "es_MX",
  contact: {
    email: "studiovink27@gmail.com",
    /** Correo propio de NUMA Real Estate (solo en sus páginas). */
    numaEmail: "numarealstatemkt@gmail.com",
    /**
     * WhatsApp de VINK. Números en formato internacional sin signos ni espacios.
     * Se muestran sin nombre: en la web no se dice de quién es cada número.
     */
    whatsapp: [
      { number: "526241598365", display: "+52 624 159 8365" },
      { number: "523328361311", display: "+52 33 2836 1311" },
    ],
    /** WhatsApp propio de NUMA Real Estate (solo en sus páginas). */
    numaWhatsapp: { number: "523313602533", display: "+52 33 1360 2533" },
    instagram: "https://www.instagram.com/vinkcreativestudio/",
    instagramHandle: "@vinkcreativestudio",
    tiktok: "https://www.tiktok.com/@vinkcreativestudio",
    tiktokHandle: "@vinkcreativestudio",
  },
} as const;

export const whatsappUrl = (number: string, message?: string) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export type ServiceSlug =
  | "creative-studio"
  | "branding"
  | "web-studio"
  | "social-content";

/** Las cuatro especialidades definitivas (sin VINK Strategy). */
export const specialties: {
  slug: ServiceSlug;
  name: string;
  short: string;
  summary: L;
}[] = [
  {
    slug: "creative-studio",
    name: "VINK Creative Studio",
    short: "Creative Studio",
    summary: { es: "Producción visual e IA", en: "Visual production & AI" },
  },
  {
    slug: "branding",
    name: "VINK Branding",
    short: "Branding",
    summary: { es: "Identidad de marca", en: "Brand identity" },
  },
  {
    slug: "web-studio",
    name: "VINK Web Studio",
    short: "Web Studio",
    summary: { es: "Diseño y desarrollo web", en: "Web design & development" },
  },
  {
    slug: "social-content",
    name: "VINK Social & Content",
    short: "Social & Content",
    summary: { es: "Gestión mensual de redes sociales", en: "Monthly social media management" },
  },
];

/** Cada especialidad es una sección de la página principal. */
export const serviceHref = (slug: ServiceSlug) => `/#${slug}`;

/** Submarcas de VINK, con página propia. */
export const subBrands = [
  {
    slug: "numa-real-estate",
    name: "NUMA Real Estate",
    summary: { es: "Marketing para propiedades, hoteles y yates", en: "Marketing for properties, hotels and yachts" },
    href: "/numa-real-estate",
  },
] as const;

export const mainNav = [
  { label: { es: "Inicio", en: "Home" }, href: "/" },
  { label: { es: "Nosotros", en: "About Us" }, href: "/#about" },
  { label: { es: "Servicios", en: "Services" }, href: "/#services", children: specialties },
  { label: { es: "Proyectos", en: "Our Work" }, href: "/work" },
  { label: { es: "Contacto", en: "Contact" }, href: "/#contact" },
] as const;

export const legalNav = [
  { label: { es: "Aviso de Privacidad", en: "Privacy Notice" }, href: "/aviso-de-privacidad" },
  { label: { es: "Términos y Condiciones", en: "Terms & Conditions" }, href: "/terminos-y-condiciones" },
] as const;
