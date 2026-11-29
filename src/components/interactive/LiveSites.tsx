"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useT } from "@/components/i18n/LangProvider";
import { cn } from "@/lib/cn";

/*
 * Sitios de ejemplo navegables. Cada uno vive completo en /public/examples/<slug>/
 * y se muestra dentro de un iframe: no es una captura, se puede hacer scroll y dar clic.
 * Escritorio: el sitio se renderiza a 1440 px y se escala al ancho disponible.
 */
type Site = {
  slug: string;
  name: string;
  kind: { es: string; en: string };
  /** Botón extra debajo del sitio (p. ej. ir a la landing de NUMA). */
  cta?: { href: string; label: { es: string; en: string } };
};

const sites: Site[] = [
  { slug: "fuso", name: "FUSO", kind: { es: "Restaurante", en: "Restaurant" } },
  { slug: "clara", name: "CLARA", kind: { es: "Salud integral", en: "Integrative health" } },
  { slug: "mozvar", name: "MOZVAR", kind: { es: "Despacho legal", en: "Law firm" } },
  {
    slug: "numa",
    name: "NUMA",
    kind: { es: "Inmobiliaria", en: "Real estate" },
    cta: { href: "/numa-real-estate", label: { es: "Conoce NUMA Real Estate", en: "Discover NUMA Real Estate" } },
  },
];

/** Slug del proyecto en /work → carpeta del sitio en /examples. */
const projectToSite: Record<string, string> = { "numa-private-residences": "numa" };

type Device = "desktop" | "mobile";
const DESKTOP_W = 1440;
const MOBILE = { w: 390, h: 844 };

export function LiveSites({ only }: { only?: string }) {
  const { t, h } = useT();
  const onlySite = only ? (projectToSite[only] ?? only) : undefined;
  const list = onlySite ? sites.filter((s) => s.slug === onlySite) : sites;
  const [active, setActive] = useState<string>(list[0]?.slug ?? "fuso");
  const [device, setDevice] = useState<Device>("desktop");
  const site = list.find((s) => s.slug === active) ?? list[0];
  if (!site) return null;
  const src = `/examples/${site.slug}/index.html`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        {list.length > 1 ? (
          <div role="tablist" aria-label={t({ es: "Sitios de ejemplo", en: "Example sites" })} className="flex flex-wrap gap-2">
            {list.map((s) => {
              const on = s.slug === site.slug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(s.slug)}
                  className={cn(
                    "relative inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[13px] font-medium uppercase tracking-wide transition-colors",
                    on ? "text-cream" : "bg-white/8 text-cream/80 hover:bg-white/15",
                  )}
                >
                  {on && (
                    <motion.span
                      layoutId="live-site-tab"
                      aria-hidden
                      className="absolute inset-0 -z-0 rounded-full bg-burgundy"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative">{s.name}</span>
                  <span className="relative text-[11px] normal-case tracking-normal text-cream/55">{t(s.kind)}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-3">
          <div role="group" aria-label={t({ es: "Dispositivo", en: "Device" })} className="inline-flex rounded-full bg-white/8 p-1">
            {(["desktop", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={device === d}
                onClick={() => setDevice(d)}
                className={cn(
                  "min-h-9 rounded-full px-4 text-xs font-medium uppercase tracking-wide transition-colors",
                  device === d ? "bg-cream text-charcoal" : "text-cream/70 hover:text-cream",
                )}
              >
                {d === "desktop" ? "Desktop" : "Mobile"}
              </button>
            ))}
          </div>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs uppercase tracking-wide text-cream/70 underline underline-offset-4 hover:text-cream sm:inline"
          >
            {t({ es: "Abrir en pestaña nueva", en: "Open in new tab" })} ↗
          </a>
        </div>
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${site.slug}-${device}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {device === "desktop" ? (
              <DesktopFrame src={src} title={`${site.name} — ${t(site.kind)}`} />
            ) : (
              <MobileFrame src={src} title={`${site.name} — ${t(site.kind)}`} />
            )}
          </motion.div>
        </AnimatePresence>
        {site.cta && (
          <div className="mt-5 flex justify-center">
            <Link
              href={h(site.cta.href)}
              className="group inline-flex min-h-11 items-center gap-3 rounded-full bg-white px-6 text-[13px] font-medium tracking-wide text-charcoal transition-opacity hover:opacity-90"
            >
              {t(site.cta.label)}
              <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        )}
        <p className="mt-4 text-center text-xs text-cream/50">
          {t({
            es: "Sitio conceptual creado por VINK. Imágenes generadas con IA.",
            en: "Concept site created by VINK. AI-generated imagery.",
          })}
        </p>
      </div>
    </div>
  );
}

/** Ventana de navegador con el sitio a 1440 px, escalado al ancho del contenedor. */
function DesktopFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / DESKTOP_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl bg-ink-3 ring-1 ring-white/10">
      <div className="flex h-9 items-center gap-2 border-b border-white/10 px-4">
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="size-2.5 rounded-full bg-white/20" />
        <span className="ml-3 truncate text-[11px] text-cream/50">{title}</span>
      </div>
      <div ref={box} className="relative aspect-[16/10] w-full overflow-hidden bg-white" data-cursor="Scroll">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="absolute left-0 top-0 origin-top-left border-0"
          style={{ width: DESKTOP_W, height: `${100 / scale}%`, transform: `scale(${scale})` }}
        />
      </div>
    </div>
  );
}

/** Teléfono a 390 × 844 px, escalado para caber en pantalla. */
function MobileFrame({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const maxH = Math.min(window.innerHeight * 0.78, 760);
      const maxW = el.clientWidth - 24;
      setScale(Math.min(1, maxH / MOBILE.h, maxW / MOBILE.w));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={box} className="flex justify-center rounded-2xl bg-ink-3 py-8 ring-1 ring-white/10">
      <div
        className="overflow-hidden rounded-[2.2rem] bg-black p-2.5 shadow-2xl ring-1 ring-white/15"
        style={{ width: MOBILE.w * scale + 20, height: MOBILE.h * scale + 20 }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[1.7rem] bg-white">
          <iframe
            src={src}
            title={title}
            loading="lazy"
            className="absolute left-0 top-0 origin-top-left border-0"
            style={{ width: MOBILE.w, height: MOBILE.h, transform: `scale(${scale})` }}
          />
        </div>
      </div>
    </div>
  );
}
