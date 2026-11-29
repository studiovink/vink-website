"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

/** Línea fina arriba que avanza con la lectura de la página. */
export function ScrollProgress({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left", className)}
      style={{ scaleX }}
    />
  );
}
