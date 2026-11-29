"use client";

import { motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";
import { cn } from "@/lib/cn";
import { locales, switchPath, type Lang } from "@/lib/i18n";
import { staticPreview } from "@/lib/static-preview";
import { useLang } from "./LangProvider";

/**
 * Interruptor ES / EN. Cambia de idioma sin perder la página ni la posición:
 * la misma sección aparece traducida.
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

  const dark = tone === "dark";

  return (
    <div
      role="group"
      aria-label={lang === "en" ? "Language" : "Idioma"}
      className={cn(
        "relative inline-flex h-6 items-center rounded-full p-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]",
        dark ? "bg-white/10 text-cream ring-1 ring-white/15" : "bg-black/5 text-charcoal ring-1 ring-black/10",
        pending && "opacity-70",
        className,
      )}
    >
      {locales.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            aria-label={l === "es" ? "Español" : "English"}
            onClick={() => go(l)}
            className={cn(
              "relative z-10 flex h-5 min-w-8 items-center justify-center rounded-full px-2 transition-colors duration-300",
              active ? (dark ? "text-charcoal" : "text-white") : dark ? "text-cream/60 hover:text-cream" : "text-charcoal/55 hover:text-charcoal",
            )}
          >
            {active && (
              <motion.span
                layoutId={`lang-thumb-${tone}`}
                aria-hidden
                className={cn("absolute inset-0 -z-10 rounded-full", dark ? "bg-cream" : "bg-charcoal")}
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
