"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Texto cuyas letras se difuminan al acercarse el cursor (o el dedo al deslizar).
 * Cada letra se desenfoca según su distancia al puntero y vuelve a enfocarse al alejarse.
 * Sin efecto con "reducir movimiento". El texto accesible va aparte (sr-only en el h1).
 */
export function BlurText({
  text,
  className,
  maxBlur = 14,
}: {
  text: string;
  className?: string;
  /** Desenfoque máximo en px justo bajo el cursor. */
  maxBlur?: number;
}) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-l]"));
    let frame = 0;
    let point: { x: number; y: number } | null = null;

    const paint = () => {
      frame = 0;
      for (const l of letters) {
        if (!point) {
          l.style.filter = "";
          l.style.opacity = "";
          continue;
        }
        const r = l.getBoundingClientRect();
        // Radio de influencia proporcional al tamaño de la letra.
        const radius = r.height * 1.1;
        const d = Math.hypot(point.x - (r.left + r.width / 2), point.y - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / radius) ** 1.6;
        l.style.filter = k > 0.01 ? `blur(${(k * maxBlur).toFixed(1)}px)` : "";
        l.style.opacity = k > 0.01 ? String(1 - k * 0.35) : "";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const move = (e: PointerEvent) => {
      point = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const leave = () => {
      point = null;
      schedule();
    };
    // En táctil, al levantar el dedo las letras vuelven a enfocarse.
    const up = (e: PointerEvent) => e.pointerType !== "mouse" && leave();

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [maxBlur]);

  return (
    <span ref={root} className={cn("inline-block", className)}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          data-l
          className="inline-block transition-[filter,opacity] duration-500 ease-out will-change-[filter]"
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
