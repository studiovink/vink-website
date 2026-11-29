"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { NumaLogo } from "@/components/brand/NumaLogo";
import { useT } from "@/components/i18n/LangProvider";
import { LangSwitch } from "@/components/i18n/LangSwitch";
import { cn } from "@/lib/cn";

const links = [
  { label: { es: "Nosotros", en: "About" }, href: "#about" },
  { label: { es: "Para quién", en: "Who it's for" }, href: "#selected" },
  { label: { es: "Servicios", en: "Services" }, href: "#services" },
  { label: { es: "Mercados", en: "Markets" }, href: "#markets" },
  { label: { es: "Contacto", en: "Contact" }, href: "#contact" },
];

/**
 * Header de NUMA: transparente sobre la imagen de inicio (logo blanco) y
 * blanco al bajar (logo negro). "MENU +" abre un menú a pantalla completa.
 */
export function NumaHeader() {
  const { t, h } = useT();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !solid && !open; // sobre la imagen

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          light ? "text-white" : "border-b border-charcoal/10 bg-white/90 text-charcoal backdrop-blur-md",
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-charcoal focus:px-4 focus:py-2 focus:text-cream"
        >
          {t({ es: "Saltar al contenido", en: "Skip to content" })}
        </a>
        <div className="container-vink flex h-20 items-center justify-between md:h-24">
          <div className="flex flex-col items-start gap-1.5">
            <LangSwitch tone={light ? "dark" : "light"} />
            <Link href={h("/numa-real-estate")} aria-label="NUMA Real Estate" onClick={() => setOpen(false)}>
              <NumaLogo variant={light ? "white" : "black"} className="h-5 md:h-6" />
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <Link href={h("/")} className="hidden text-[11px] font-medium uppercase tracking-[0.06em] opacity-70 hover:opacity-100 sm:block">
              by VINK
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="numa-menu"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex min-h-10 items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em]"
            >
              {open ? t({ es: "Cerrar", en: "Close" }) : "Menu"}
              <span aria-hidden className={cn("text-base transition-transform duration-300", open && "rotate-45")}>
                +
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="numa-menu"
            aria-label="NUMA"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white text-charcoal"
          >
            <div className="container-vink flex min-h-full flex-col justify-between pb-10 pt-28">
              <ul>
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-charcoal/10"
                  >
                    <a href={l.href} onClick={() => setOpen(false)} className="display block py-3 text-5xl hover:text-numa md:text-7xl">
                      {t(l.label)}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm">
                <a href="#contact" onClick={() => setOpen(false)} className="font-medium underline underline-offset-4">
                  {t({ es: "Cotizar mi propiedad", en: "Quote my property" })}
                </a>
                <Link href={h("/")} className="text-charcoal/60 hover:text-charcoal">
                  {t({ es: "Una submarca de VINK Creative Studio", en: "A sub-brand of VINK Creative Studio" })} →
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
