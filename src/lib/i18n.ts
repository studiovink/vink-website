/*
 * Idiomas del sitio. Español es el principal (URLs sin prefijo);
 * inglés vive bajo /en.
 */
export const locales = ["es", "en"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "es";

/** Texto en ambos idiomas. */
export type L<T = string> = { es: T; en: T };

export const isLang = (v: unknown): v is Lang => v === "es" || v === "en";

/** Prefijo de ruta para un idioma: "" en español, "/en" en inglés. */
export const langPrefix = (lang: Lang) => (lang === "en" ? "/en" : "");

/** Convierte una ruta interna ("/work", "/#contact") a la del idioma. */
export function href(lang: Lang, path: string) {
  if (lang === "es" || /^(https?:|mailto:|tel:)/.test(path)) return path;
  if (path === "/") return "/en";
  if (path.startsWith("/#")) return `/en${path.slice(1)}`;
  return `/en${path}`;
}

/** Cambia la ruta actual al otro idioma, conservando la página. */
export function switchPath(pathname: string, to: Lang) {
  const bare = pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
  return to === "en" ? (bare === "/" ? "/en" : `/en${bare}`) : bare;
}

/** Ruta sin prefijo de idioma. */
export const barePath = (pathname: string) => pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
