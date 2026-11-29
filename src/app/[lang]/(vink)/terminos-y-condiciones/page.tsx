import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getTerms } from "@/content/legal";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: getTerms(lang).title,
    description:
      lang === "en"
        ? "General terms of use of the VINK Creative Studio website."
        : "Condiciones generales de uso del sitio web de VINK Creative Studio.",
  };
}

export default async function TermsPage() {
  const lang = await getLang();
  return <LegalPage doc={getTerms(lang)} lang={lang} />;
}
