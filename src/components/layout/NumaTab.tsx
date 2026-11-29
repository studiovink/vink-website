"use client";

import Link from "next/link";
import { useT } from "@/components/i18n/LangProvider";
import { getAsset } from "@/content/assets";

/**
 * Pestaña fija hacia la landing de NUMA Real Estate: lengüeta vertical en el
 * borde derecho, siempre visible (más compacta en celular).
 */
export function NumaTab() {
  const { t, h } = useT();
  const logo = getAsset("numa.logo.black");

  return (
    <Link
      href={h("/numa-real-estate")}
      aria-label={t({
        es: "Ir a NUMA Real Estate, submarca de VINK para propiedades, hoteles y yates",
        en: "Go to NUMA Real Estate, VINK's sub-brand for properties, hotels and yachts",
      })}
      className="group fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-xl bg-white px-1.5 py-3 text-charcoal shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-[padding] duration-500 ease-vink hover:pr-3 md:gap-3 md:rounded-l-2xl md:px-3 md:py-5 md:hover:pr-5"
    >
      {logo.src ? (
        // eslint-disable-next-line @next/next/no-img-element -- logo de tamaño libre
        <img src={logo.src} alt="" className="w-6 md:w-10" />
      ) : (
        <span className="display text-sm">NUMA</span>
      )}
      <span className="rotate-180 text-[9px] font-semibold uppercase tracking-[0.16em] [writing-mode:vertical-rl] md:text-[11px]">
        Real Estate
      </span>
    </Link>
  );
}
