"use client";

import { createContext, useContext } from "react";
import { defaultLang, href as toHref, type L, type Lang } from "@/lib/i18n";

const LangContext = createContext<Lang>(defaultLang);

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Idioma actual en Client Components. */
export function useLang() {
  return useContext(LangContext);
}

/** Atajos para Client Components: t({es, en}) y h("/ruta"). */
export function useT() {
  const lang = useLang();
  return {
    lang,
    t: <T,>(v: L<T>) => v[lang],
    h: (path: string) => toHref(lang, path),
  };
}
