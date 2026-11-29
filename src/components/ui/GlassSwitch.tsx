"use client";

import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";

export type GlassOption<T extends string> = { value: T; label: string; ariaLabel?: string; lang?: string };

/**
 * Switch de dos opciones estilo vidrio (tipo Apple): se puede tocar o
 * arrastrar la bolita de un lado a otro. Teclado: flechas o Enter/Espacio.
 */
export function GlassSwitch<T extends string>({
  options,
  value,
  onChange,
  tone = "dark",
  size = "sm",
  label,
  className,
}: {
  options: [GlassOption<T>, GlassOption<T>];
  value: T;
  onChange: (value: T) => void;
  /** "dark": sobre fondos oscuros o fotos. "light": sobre blanco. */
  tone?: "dark" | "light";
  size?: "sm" | "md";
  /** Nombre accesible del grupo. */
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [seg, setSeg] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);
  const x = useMotionValue(0);
  const index = options.findIndex((o) => o.value === value);
  const shown = preview ?? index;
  const pad = size === "sm" ? 3 : 4;

  // Ancho de cada mitad (el riel se divide en dos columnas iguales).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setSeg((el.clientWidth - pad * 2) / 2);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pad]);

  // La bolita va a la opción activa.
  useEffect(() => {
    if (!seg || dragging) return;
    const target = index * seg;
    if (reduce) x.set(target);
    else animate(x, target, { type: "spring", stiffness: 520, damping: 38 });
  }, [index, seg, dragging, reduce, x]);

  const choose = (i: number) => {
    const next = options[i];
    if (next && next.value !== value) onChange(next.value);
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") choose(1);
    else if (e.key === "ArrowLeft") choose(0);
    else return;
    e.preventDefault();
  };

  const dark = tone === "dark";
  const h = size === "sm" ? "h-7" : "h-10";

  return (
    <div
      ref={track}
      role="group"
      aria-label={label}
      onKeyDown={onKey}
      className={cn(
        "relative isolate grid select-none grid-cols-2 rounded-full backdrop-blur-xl backdrop-saturate-150",
        h,
        size === "sm" ? "p-[3px] text-[10px]" : "p-1 text-xs",
        "font-semibold uppercase tracking-[0.08em]",
        dark
          ? "bg-white/[0.08] ring-1 ring-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(0,0,0,0.25),0_8px_24px_rgba(0,0,0,0.25)]"
          : "bg-black/[0.04] ring-1 ring-black/10 shadow-[inset_0_1px_1px_rgba(0,0,0,0.06),0_6px_18px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      {/* Capa de botones (clic y teclado) */}
      {options.map((o, i) => (
        <button
          key={o.value}
          type="button"
          lang={o.lang}
          aria-pressed={i === index}
          aria-label={o.ariaLabel ?? o.label}
          onClick={() => choose(i)}
          className={cn(
            "relative z-0 rounded-full outline-offset-2",
            size === "sm" ? "min-w-9 px-2.5" : "min-w-[5.5rem] px-4",
          )}
        />
      ))}

      {/* Bolita de vidrio: se arrastra o se toca */}
      {seg > 0 && (
        <motion.div
          aria-hidden
          drag="x"
          dragConstraints={{ left: 0, right: seg }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragStart={() => setDragging(true)}
          onDrag={() => setPreview(x.get() > seg / 2 ? 1 : 0)}
          onDragEnd={() => {
            const i = x.get() > seg / 2 ? 1 : 0;
            setDragging(false);
            setPreview(null);
            choose(i);
            animate(x, i * seg, { type: "spring", stiffness: 520, damping: 38 });
          }}
          onTap={() => !dragging && choose(index === 0 ? 1 : 0)}
          whileTap={reduce ? undefined : { scale: 1.08 }}
          whileDrag={reduce ? undefined : { scale: 1.14 }}
          style={{ x, width: seg, top: pad, bottom: pad, left: pad }}
          className={cn(
            "absolute z-10 cursor-grab touch-none rounded-full active:cursor-grabbing",
            dark
              ? "bg-gradient-to-b from-white/95 to-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_1px_rgba(0,0,0,0.12),0_4px_14px_rgba(0,0,0,0.35)] ring-1 ring-white/70"
              : "bg-gradient-to-b from-white to-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_8px_rgba(0,0,0,0.16),0_0_0_0.5px_rgba(0,0,0,0.08)]",
          )}
        />
      )}

      {/* Etiquetas (encima de la bolita, sin capturar el puntero) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 grid grid-cols-2" style={{ padding: pad }}>
        {options.map((o, i) => (
          <span
            key={o.value}
            className={cn(
              "flex items-center justify-center transition-colors duration-200",
              i === shown ? "text-charcoal" : dark ? "text-cream/65" : "text-charcoal/50",
            )}
          >
            {o.label}
          </span>
        ))}
      </div>
    </div>
  );
}
