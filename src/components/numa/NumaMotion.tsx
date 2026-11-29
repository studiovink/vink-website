"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Movimiento de la landing de NUMA: zoom lento y parallax en el inicio,
 * fotos que se descubren con escuadras, títulos que suben palabra por palabra.
 * Todo se apaga con "reducir movimiento".
 */

const ease = [0.22, 1, 0.36, 1] as const;

/** Fondo del inicio: entra con un zoom lento y baja más despacio que la página. */
export function HeroBackdrop({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], ["0%", "16%"]);
  return (
    <motion.div className="absolute inset-0 -z-20 overflow-hidden" style={reduce ? undefined : { y }}>
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.14 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.8, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Contenido del inicio que sube y se desvanece al bajar. */
export function HeroFade({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 650], [1, 0]);
  const y = useTransform(scrollY, [0, 650], [0, -90]);
  return (
    <motion.div className={className} style={reduce ? undefined : { opacity, y }}>
      {children}
    </motion.div>
  );
}

/** Flechita que invita a bajar. */
export function Nudge({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className="inline-block"
      animate={reduce ? undefined : { y: [0, 5, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.span>
  );
}

/**
 * Foto que se descubre de abajo hacia arriba al entrar en pantalla.
 * Con `brackets`, aparecen las escuadras en dos esquinas (como el carrusel).
 */
export function FramedReveal({
  children,
  className,
  brackets = false,
}: {
  children: ReactNode;
  className?: string;
  brackets?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const on = reduce || inView;
  return (
    <div ref={ref} className={cn("group relative", className)}>
      <motion.div
        className="relative overflow-hidden"
        initial={reduce ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
        animate={on ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: 1.3, ease }}
      >
        <motion.div
          initial={reduce ? false : { scale: 1.18 }}
          animate={on ? { scale: 1 } : undefined}
          transition={{ duration: 1.8, ease }}
        >
          {children}
        </motion.div>
      </motion.div>
      {brackets && (
        <>
          <motion.span
            aria-hidden
            initial={reduce ? false : { opacity: 0, x: -10, y: 10 }}
            animate={on ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={{ delay: 1, duration: 0.7, ease }}
            className="pointer-events-none absolute -right-3 -top-3"
          >
            <span className="block size-4 border-r border-t border-current transition-transform duration-500 ease-vink group-hover:-translate-y-1 group-hover:translate-x-1" />
          </motion.span>
          <motion.span
            aria-hidden
            initial={reduce ? false : { opacity: 0, x: 10, y: -10 }}
            animate={on ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={{ delay: 1, duration: 0.7, ease }}
            className="pointer-events-none absolute -bottom-3 -left-3"
          >
            <span className="block size-4 border-b border-l border-current transition-transform duration-500 ease-vink group-hover:-translate-x-1 group-hover:translate-y-1" />
          </motion.span>
        </>
      )}
    </div>
  );
}

/** Título cuyas palabras suben desde una máscara al entrar en pantalla. */
export function RiseWords({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h2" | "p";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "110%" }}
                animate={reduce || inView ? { y: "0%" } : undefined}
                transition={{ duration: 0.9, delay: delay + i * 0.06, ease }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </Tag>
  );
}
