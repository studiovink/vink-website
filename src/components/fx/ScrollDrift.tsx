"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Título que se desliza de lado mientras cruza la pantalla. */
export function ScrollDrift({
  children,
  className,
  from = "6%",
  to = "-6%",
}: {
  children: ReactNode;
  className?: string;
  from?: string;
  to?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], [from, to]);
  // El contenedor recorta lo que sale de lado: nunca genera scroll horizontal.
  return (
    <div ref={ref} className="overflow-x-clip">
      <motion.div className={className} style={reduce ? undefined : { x }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Desplazamiento ligado al scroll de la página (para el inicio). */
export function ScrollShift({
  children,
  className,
  x = "-20%",
  range = 700,
}: {
  children: ReactNode;
  className?: string;
  x?: string;
  range?: number;
}) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const tx = useTransform(scrollY, [0, range], ["0%", x]);
  const opacity = useTransform(scrollY, [0, range], [1, 0.25]);
  return (
    <motion.span className={className} style={reduce ? undefined : { x: tx, opacity, display: "block" }}>
      {children}
    </motion.span>
  );
}
