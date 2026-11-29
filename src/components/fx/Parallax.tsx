"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Imagen con parallax: el contenido (un <MediaSlot fill />) se desplaza más
 * lento que la página. El contenedor necesita tamaño propio (aspect-* o fill).
 */
export function Parallax({
  children,
  className,
  amount = 8,
  fill = false,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  /** Ocupa todo el contenedor padre (posicionado). */
  fill?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={cn(fill ? "absolute inset-0" : "relative", "overflow-hidden", className)}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale: 1 + (amount * 2.2) / 100 }}>
        {children}
      </motion.div>
    </div>
  );
}
