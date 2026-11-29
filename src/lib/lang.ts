import { lang as rootLang } from "next/root-params";
import { defaultLang, isLang, type Lang } from "./i18n";

/** Idioma de la ruta actual (solo en Server Components). */
export async function getLang(): Promise<Lang> {
  const l = await rootLang();
  return isLang(l) ? l : defaultLang;
}
