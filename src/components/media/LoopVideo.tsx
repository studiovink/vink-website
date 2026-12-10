"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

type LoopVideoProps = {
  src: string;
  srcMobile?: string;
  poster?: string;
  posterMobile?: string;
  label?: string;
  /**
   * loop:    se reproduce solo mientras está en pantalla (hero, fondos).
   * preview: vista previa; en computadora al pasar el cursor o enfocar el
   *          elemento padre `.group`, en pantallas táctiles cuando está visible.
   */
  mode?: "loop" | "preview";
  /** El video tiene audio: arranca en silencio y muestra un botón de sonido. */
  sound?: boolean;
};

/**
 * Video en bucle (sin sonido, salvo que `sound` active el botón de audio), optimizado:
 * - No descarga nada hasta acercarse a la pantalla.
 * - Usa la versión vertical en celulares en orientación vertical.
 * - Con movimiento reducido o ahorro de datos se queda en el póster.
 */
export function LoopVideo({ src, srcMobile, poster, posterMobile, label, mode = "loop", sound = false }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [near, setNear] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);
  // Con movimiento reducido no hay reproducción automática, pero el usuario
  // puede iniciar a mano un video con sonido.
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px) and (orientation: portrait)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Carga diferida: solo asigna la fuente cuando está cerca de la pantalla
  // (nunca, si el usuario activó el ahorro de datos).
  useEffect(() => {
    const el = ref.current;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!el || near || conn?.saveData) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  const still = reduce && !started;

  // Reproducción
  useEffect(() => {
    const video = ref.current;
    if (!video || !near || still || paused) return;
    const play = () => video.play().catch(() => {});
    const pause = () => video.pause();

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (mode === "preview" && canHover) {
      const host = video.closest(".group") ?? video.parentElement;
      if (!host) return;
      const stop = () => {
        pause();
        video.currentTime = 0;
      };
      host.addEventListener("pointerenter", play);
      host.addEventListener("pointerleave", stop);
      host.addEventListener("focusin", play);
      host.addEventListener("focusout", stop);
      return () => {
        host.removeEventListener("pointerenter", play);
        host.removeEventListener("pointerleave", stop);
        host.removeEventListener("focusin", play);
        host.removeEventListener("focusout", stop);
      };
    }

    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? play() : pause()),
      { threshold: mode === "preview" ? 0.6 : 0.1 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [near, still, paused, mode, mobile]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    if (!next) {
      // Al activar el sonido, desde el principio para escuchar el mensaje completo.
      video.currentTime = 0;
      video.play().catch(() => {});
      setPaused(false);
      setStarted(true);
    }
    setMuted(next);
  };

  const useMobile = mobile && srcMobile;
  const currentSrc = useMobile ? srcMobile : src;

  // El elemento se vuelve a crear al cambiar de versión: conserva el estado del sonido.
  useEffect(() => {
    if (ref.current) ref.current.muted = muted;
  }, [muted, useMobile]);

  return (
    <>
      <video
        ref={ref}
        key={useMobile ? "m" : "d"}
        className="absolute inset-0 size-full object-cover"
        src={near && (!still || sound) ? currentSrc : undefined}
        poster={useMobile ? (posterMobile ?? poster) : poster}
        muted
        loop
        playsInline
        disablePictureInPicture
        controlsList="nodownload noremoteplayback"
        preload="none"
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
      />
      {sound && (
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Activar sonido" : "Silenciar"}
          className="absolute bottom-4 left-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur transition hover:bg-black/50"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden
            className="size-[18px]"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3.5 9.5v5h3.8l4.7 4V5.5l-4.7 4H3.5z" fill="currentColor" stroke="none" />
            {muted ? <path d="M16 9.5l5 5m0-5l-5 5" /> : <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11" />}
          </svg>
        </button>
      )}
      {mode === "loop" && !still && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Reproducir video" : "Pausar video"}
          className="absolute bottom-4 right-4 z-10 inline-flex size-10 items-center justify-center rounded-full bg-black/30 text-xs text-white backdrop-blur transition hover:bg-black/50"
        >
          {paused ? "▶" : "❚❚"}
        </button>
      )}
    </>
  );
}
