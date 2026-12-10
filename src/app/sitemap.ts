import type { MetadataRoute } from "next";
import { visibleProjects } from "@/content/projects";
import { legalNav, site } from "@/content/site";

/*
 * Mapa del sitio para Google (/sitemap.xml). Cada página va en español (sin
 * prefijo) con su versión en inglés (/en/…) como alternativa de idioma.
 * Las páginas de links de la bio no se incluyen.
 */
const paths = [
  "/",
  "/work",
  ...visibleProjects.map((p) => `/work/${p.slug}`),
  "/numa-real-estate",
  ...legalNav.map((l) => l.href),
];

const abs = (path: string, lang: "es" | "en") =>
  `${site.url}${lang === "en" ? (path === "/" ? "/en" : `/en${path}`) : path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const languages = { es: abs(path, "es"), en: abs(path, "en") };
    return (["es", "en"] as const).map((lang) => ({
      url: abs(path, lang),
      alternates: { languages },
    }));
  });
}
