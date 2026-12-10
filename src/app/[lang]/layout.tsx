import type { Metadata, Viewport } from "next";
import { MotionConfig } from "motion/react";
import { notFound } from "next/navigation";
import { LangProvider } from "@/components/i18n/LangProvider";
import { MediaGuard } from "@/components/media/MediaGuard";
import { site } from "@/content/site";
import { isLang, locales } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { bodyFont, headingFont } from "../fonts";
import "../globals.css";

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} — ${site.concept[lang]}`,
      template: `%s · ${site.name}`,
    },
    description: site.description[lang],
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : "es_MX",
      siteName: site.name,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  return (
    <html lang={lang} className={`${bodyFont.variable} ${headingFont.variable}`}>
      <body className="flex min-h-dvh flex-col">
        {/* reducedMotion="user": respeta la preferencia del dispositivo en todas las animaciones */}
        <MotionConfig reducedMotion="user">
          <LangProvider lang={lang}>{children}</LangProvider>
        </MotionConfig>
        <MediaGuard />
      </body>
    </html>
  );
}
