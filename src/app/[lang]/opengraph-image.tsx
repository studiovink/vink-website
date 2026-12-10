import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { isLang, locales } from "@/lib/i18n";
import { dataUri, ogFonts, ogSize } from "@/lib/og";

/* Imagen al compartir el link de VINK (WhatsApp, redes, etc.). */
export const alt = "VINK Creative Studio";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const cream = "#F5F0EA";
const muted = "rgba(245, 240, 234, 0.62)";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : "es";
  const [first, second] = site.concept[lang].split(/(?<=\.)\s+/);
  const logo = await dataUri("vink-logo-cream.svg", "image/svg+xml");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: cream,
          fontFamily: "Inter",
          backgroundColor: "#0A0A0A",
          backgroundImage: "radial-gradient(circle at 92% 115%, #5a2533 0%, #3f1521 22%, #0A0A0A 62%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <img src={logo} width={300} height={88} alt="" />
            <div style={{ marginTop: 18, fontSize: 20, letterSpacing: 6, color: muted }}>CREATIVE STUDIO</div>
          </div>
          <div style={{ fontSize: 20, letterSpacing: 4, color: muted }}>LOS CABOS · GUADALAJARA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Inter Tight", fontSize: 86, lineHeight: 1, letterSpacing: -3 }}>{first}</div>
          <div style={{ fontFamily: "Inter Tight", fontSize: 86, lineHeight: 1, letterSpacing: -3, color: muted }}>
            {second}
          </div>
          <div style={{ marginTop: 36, fontSize: 24, color: muted }}>
            {lang === "en"
              ? "Branding · Websites · Social & Content · Visual production"
              : "Branding · Páginas web · Contenido para redes · Producción visual"}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
