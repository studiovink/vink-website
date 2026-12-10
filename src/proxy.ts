import { NextResponse, type NextRequest } from "next/server";

/*
 * Idiomas por URL:
 *   /…      → español (se reescribe internamente a /es/…)
 *   /en/…   → inglés
 *   /es/…   → redirige a la versión sin prefijo
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  // Imágenes para compartir el link (Open Graph): se sirven tal cual, sin redirigir.
  if (pathname.includes("/opengraph-image")) return;

  if (pathname === "/es" || pathname.startsWith("/es/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/es${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Todo excepto archivos internos, estáticos y con extensión (imágenes, videos, icon.svg…).
  matcher: ["/((?!_next|api|media|brand|examples|.*\\.[\\w]+$).*)"],
};
