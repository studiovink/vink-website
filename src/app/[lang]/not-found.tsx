"use client";

import { useT } from "@/components/i18n/LangProvider";
import { PillLink } from "@/components/ui/Button";

export default function NotFound() {
  const { t, h } = useT();
  return (
    <section className="flex min-h-[100svh] flex-col justify-end bg-ink pb-16 pt-36 text-cream">
      <div className="container-vink">
        <p className="label text-cream/55">Error 404</p>
        <h1 className="display mt-4 text-mega">{t({ es: "Página no encontrada", en: "Page not found" })}</h1>
        <p className="mt-6 max-w-md text-lg text-cream/80">
          {t({ es: "Esta página todavía no existe. Pero las ideas sí.", en: "This page doesn't exist yet. But ideas do." })}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <PillLink href={h("/")}>{t({ es: "Volver al inicio", en: "Back to home" })}</PillLink>
          <PillLink href={h("/#contact")} variant="burgundy">
            Let&apos;s talk
          </PillLink>
        </div>
      </div>
    </section>
  );
}
