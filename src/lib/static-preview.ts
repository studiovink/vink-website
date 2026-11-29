/*
 * Vista previa estática (snapshot publicado fuera de Vercel).
 * El script de scripts/build-preview.mjs define window.__VINK_STATIC__;
 * en el sitio real no existe y nada de esto se ejecuta.
 */
export type StaticPreview = {
  /** Ruta lógica de la página actual, p. ej. "/en/work". */
  route: string;
  /** Navegación completa a una ruta lógica ("/en/work#x"). */
  go: (path: string, keepScroll?: boolean) => void;
};

declare global {
  interface Window {
    __VINK_STATIC__?: StaticPreview;
  }
}

export const staticPreview = () => (typeof window === "undefined" ? undefined : window.__VINK_STATIC__);
