import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { getPrivacyPolicy } from "@/content/legal";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: getPrivacyPolicy(lang).title,
    description:
      lang === "en"
        ? "How VINK Creative Studio collects, uses and protects your personal data."
        : "Cómo VINK Creative Studio recopila, utiliza y protege tus datos personales.",
  };
}

export default async function PrivacyPage() {
  const lang = await getLang();
  return <LegalPage doc={getPrivacyPolicy(lang)} lang={lang} />;
}
