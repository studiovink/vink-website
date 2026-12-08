"use client";

import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useT } from "@/components/i18n/LangProvider";

export type FocusItem = { key: string; title: string; text: string; media: ReactNode };

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Carrusel con foco central: la imagen activa crece, aparecen escuadras en
 * sus esquinas y su texto debajo; las demás se acomodan a los lados.
 * Avanza solo (salvo movimiento reducido), con flechas, teclado, clic y
 * arrastre: la fila sigue al dedo o al mouse y al soltar pasa a la siguiente.
 */
export function FocusCarousel({ items, interval = 4500 }: { items: FocusItem[]; interval?: number }) {
  const { t } = useT();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), interval);
    return () => clearTimeout(t);
  }, [active, paused, reduce, n, interval]);

  const go = (d: number) => setActive((a) => (((a + d) % n) + n) % n);

  // Arrastre: la fila se desplaza con el puntero y al soltar avanza 1 o 2 lugares.
  const x = useMotionValue(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x0: number; y0: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null);
  const suppressClick = useRef(false);

  const slotUnit = () => {
    const el = track.current;
    const side = el?.querySelector<HTMLElement>("[data-side]");
    const gap = el ? parseFloat(getComputedStyle(el).columnGap) || 0 : 0;
    return (side?.offsetWidth ?? 200) + gap;
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    suppressClick.current = false;
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    if (!d.moved) {
      if (Math.abs(dx) < 6) return;
      // Gesto vertical: se deja el scroll de la página.
      if (Math.abs(e.clientY - d.y0) > Math.abs(dx)) {
        drag.current = null;
        return;
      }
      d.moved = true;
      setPaused(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.v = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    x.set(dx);
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || !d.moved) return;
    suppressClick.current = true;
    const dx = x.get();
    // Un gesto = una imagen; solo un arrastre muy largo salta dos.
    const width = e.currentTarget.parentElement?.clientWidth ?? window.innerWidth;
    const far = Math.abs(dx) > Math.max(2 * slotUnit(), 0.6 * width);
    const moved = Math.abs(dx) > 40 || Math.abs(d.v) > 0.5;
    const dir = (dx !== 0 ? dx : d.v) < 0 ? 1 : -1;
    if (moved) go(dir * (far ? 2 : 1));
    animate(x, 0, { duration: reduce ? 0 : 0.8, ease });
    if (e.pointerType !== "mouse") setPaused(false);
  };
  // Ventana circular de 5 posiciones alrededor de la activa
  const slots = [-2, -1, 0, 1, 2].map((offset) => ({ offset, item: items[(active + offset + n) % n], index: (active + offset + n) % n }));
  const current = items[active];

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={t({ es: "Para quién trabajamos", en: "Who we work with" })}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      data-cursor={t({ es: "Arrastra", en: "Drag" })}
      className="outline-none"
    >
      <div className="flex h-[min(70vw,34rem)] items-center justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x, touchAction: "pan-y" }}
          className="flex cursor-grab select-none items-center justify-center gap-2 active:cursor-grabbing md:gap-3"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            if (suppressClick.current) {
              e.preventDefault();
              e.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          {slots.map(({ offset, item, index }) => {
            const isActive = offset === 0;
            return (
              <motion.button
                key={item.key}
                type="button"
                layout
                transition={{ duration: reduce ? 0 : 0.8, ease }}
                onClick={() => setActive(index)}
                data-side={isActive ? undefined : ""}
                aria-label={isActive ? item.title : `${t({ es: "Ver", en: "View" })} ${item.title}`}
                aria-current={isActive}
                className={cn(
                  "relative shrink-0",
                  isActive ? "z-10 w-[min(70vw,30rem)]" : "w-[min(20vw,15rem)] opacity-70 hover:opacity-100",
                )}
              >
                <motion.div layout className="pointer-events-none relative aspect-square overflow-hidden">
                  {item.media}
                </motion.div>
                {isActive && (
                  <>
                    <motion.span
                      aria-hidden
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -right-2 -top-2 size-3 border-r border-t border-current"
                    />
                    <motion.span
                      aria-hidden
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="absolute -bottom-2 -left-2 size-3 border-b border-l border-current"
                    />
                  </>
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[30rem] items-start justify-between gap-6 px-5 md:max-w-[min(62vw,30rem)] md:px-0">
        <div aria-live="polite" className="min-h-24 flex-1">
          {/* Barra de tiempo del avance automático */}
          <span aria-hidden className="mb-4 block h-px max-w-48 overflow-hidden bg-current/15">
            {!reduce && !paused && (
              <motion.span
                key={active}
                className="block h-full origin-left bg-current"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: interval / 1000, ease: "linear" }}
              />
            )}
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.04em]">{current.title}</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed opacity-65">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={t({ es: "Anterior", en: "Previous" })} className="inline-flex size-10 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-current">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t({ es: "Siguiente", en: "Next" })} className="inline-flex size-10 items-center justify-center rounded-full border border-current/30 transition-colors hover:border-current">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
