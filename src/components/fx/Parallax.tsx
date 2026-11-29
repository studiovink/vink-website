"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Capa de parallax: la imagen se desplaza más lento que la página.
 * La usa <MediaSlot parallax />, que deja las etiquetas fuera de la capa
 * para que nunca se recorten.
 */
export function ParallaxLayer({ children, amount = 7 }: { children: ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale: 1 + (amount * 2.2) / 100 }}>
        {children}
      </motion.div>
    </div>
  );
}
