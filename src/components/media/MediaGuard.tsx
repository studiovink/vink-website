"use client";

import { useEffect } from "react";

/**
 * Protección básica de fotos y videos: bloquea el clic derecho («Guardar imagen /
 * video como…») y el arrastre de archivos. El texto se puede seguir seleccionando
 * y copiando (correo, teléfono). No evita capturas de pantalla: ninguna web puede.
 */
export function MediaGuard() {
  useEffect(() => {
    const isMedia = (t: EventTarget | null) => t instanceof Element && !!t.closest("img, video, picture, svg image");
    const block = (e: Event) => {
      if (isMedia(e.target)) e.preventDefault();
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);
  return null;
}
