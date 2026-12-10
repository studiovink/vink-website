import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
 * Utilidades para las imágenes al compartir el link (Open Graph).
 * Fuentes: Inter e Inter Tight (SIL OFL, ver src/assets/og/OFL-*.txt).
 */
export const ogSize = { width: 1200, height: 630 };

/* Todo lo que se lee vive en src/assets/og (ruta fija: así solo esa carpeta se incluye en el servidor). */
const file = (name: string) => readFile(join(process.cwd(), "src/assets/og", name));

export const dataUri = async (name: string, mime: string) =>
  `data:${mime};base64,${(await file(name)).toString("base64")}`;

export async function ogFonts() {
  const [heading, body] = await Promise.all([
    file("inter-tight-700.woff"),
    file("inter-500.woff"),
  ]);
  return [
    { name: "Inter Tight", data: heading, weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: body, weight: 500 as const, style: "normal" as const },
  ];
}
