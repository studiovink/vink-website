"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { GlassSwitch } from "@/components/ui/GlassSwitch";
import { cn } from "@/lib/cn";
import { switchPath, type Lang } from "@/lib/i18n";
import { staticPreview } from "@/lib/static-preview";
import { useLang } from "./LangProvider";

/**
 * Interruptor ES / EN de vidrio: se toca o se arrastra. Cambia de idioma sin
 * perder la página ni la posición: la misma sección aparece traducida.
 */
export function LangSwitch({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const lang = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const go = (to: Lang) => {
    if (to === lang) return;
    const preview = staticPreview();
    const target = switchPath(preview?.route ?? pathname, to) + window.location.search + window.location.hash;
    if (preview) return preview.go(target, true);
    startTransition(() => router.push(target, { scroll: false }));
  };

  return (
    <GlassSwitch<Lang>
      label={lang === "en" ? "Language" : "Idioma"}
      tone={tone}
      value={lang}
      onChange={go}
      options={[
        { value: "es", label: "ES", ariaLabel: "Español", lang: "es" },
        { value: "en", label: "EN", ariaLabel: "English", lang: "en" },
      ]}
      className={cn(pending && "opacity-70", className)}
    />
  );
}
