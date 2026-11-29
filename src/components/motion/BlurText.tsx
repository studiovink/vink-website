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
  tint = "#9b3d6e",
}: {
  text: string;
  className?: string;
  /** Desenfoque máximo en px justo bajo el cursor. */
  maxBlur?: number;
  /** Color que toman las letras al difuminarse. */
  tint?: string;
}) {
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-l]"));
    // El brillo usa el mismo color del tinte.
    const hex = /^#?([0-9a-f]{6})$/i.exec(tint);
    const n = hex ? parseInt(hex[1], 16) : 0x9b3d6e;
    const glow = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
    let frame = 0;
    let point: { x: number; y: number } | null = null;

    const paint = () => {
      frame = 0;
      for (const l of letters) {
        if (!point) {
          l.style.filter = "";
          l.style.opacity = "";
          l.style.color = "";
          l.style.textShadow = "";
          continue;
        }
        const r = l.getBoundingClientRect();
        // Radio de influencia proporcional al tamaño de la letra.
        const radius = r.height * 1.1;
        const d = Math.hypot(point.x - (r.left + r.width / 2), point.y - (r.top + r.height / 2));
        const k = Math.max(0, 1 - d / radius) ** 1.6;
        const on = k > 0.01;
        l.style.filter = on ? `blur(${(k * maxBlur).toFixed(1)}px)` : "";
        l.style.opacity = on ? String(1 - k * 0.2) : "";
        // Al difuminarse, la letra toma el color del tinte y brilla un poco.
        l.style.color = on ? `color-mix(in oklab, ${tint} ${Math.round(k * 100)}%, currentColor)` : "";
        l.style.textShadow = on ? `0 0 ${Math.round(k * 42)}px rgba(${glow}, ${(k * 0.85).toFixed(2)})` : "";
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
  }, [maxBlur, tint]);

  return (
    <span ref={root} className={cn("inline-block", className)}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          data-l
          className="inline-block transition-[filter,opacity,color,text-shadow] duration-500 ease-out will-change-[filter]"
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
