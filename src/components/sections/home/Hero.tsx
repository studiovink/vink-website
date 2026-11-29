import Link from "next/link";
import { LiveClock } from "@/components/interactive/LiveClock";
import { MediaSlot } from "@/components/media/MediaSlot";
import { ScrollShift } from "@/components/fx/ScrollDrift";
import { BlurText } from "@/components/motion/BlurText";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import { href as toHref } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { serviceHref, specialties } from "@/content/site";

/**
 * Inicio editorial: foto/video a pantalla completa con tinte vino que se
 * funde en negro, "VINK" y "STUDIO" escalonados (se difuminan al pasar el cursor),
 * servicios y hora local.
 */
/* La máscara de entrada deja margen alrededor para que el desenfoque no se corte. */
const mask = "block overflow-hidden -mx-[0.25em] px-[0.25em] -my-[0.12em] py-[0.12em]";

const clocks = [
  { city: "Los Cabos", tz: "America/Mazatlan" },
  { city: "Guadalajara", tz: "America/Mexico_City" },
];

export async function Hero() {
  const lang = await getLang();
  const { hero } = homeContent(lang);
  return (
    <section aria-label="VINK Creative Studio" className="relative isolate overflow-hidden bg-ink text-cream">
      <MediaSlot id="hero.video" fill priority className="-z-30" />
      {/* Tinte vino sobre la imagen */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-burgundy/60 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent via-55% to-ink" />

      <div className="container-vink flex min-h-[100svh] flex-col pb-10 pt-32 md:pb-14 md:pt-40">
        {/* Bloque compacto y centrado: lejos de las orillas y con aire para el desenfoque. */}
        <h1 className="display mx-auto w-fit uppercase leading-[0.84] text-[clamp(3.6rem,0.4rem+11vw,11.5rem)] md:mt-4">
          <span className="sr-only">{hero.title}</span>
          <ScrollShift x="-10%">
            <span aria-hidden className="block">
              <MaskLines lines={[<BlurText key="v" text="VINK" />]} delay={0.1} maskClassName={mask} />
            </span>
          </ScrollShift>
          <ScrollShift x="10%" className="pl-[0.9em]">
            <span aria-hidden className="block">
              <MaskLines lines={[<BlurText key="s" text="Studio" />]} delay={0.25} maskClassName={mask} />
            </span>
          </ScrollShift>
        </h1>

        <div className="mt-auto grid gap-10 pt-14 md:grid-cols-2 md:items-end">
          <Reveal delay={0.5}>
            <p className="max-w-sm text-sm text-cream/75">{hero.statement}</p>
            <ul className="display mt-5 text-2xl uppercase leading-[1.05] md:text-[2rem]">
              {specialties.map((s) => (
                <li key={s.slug}>
                  <Link href={toHref(lang, serviceHref(s.slug))} className="transition-colors hover:text-cream/60">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.6} className="grid grid-cols-2 gap-6 md:ml-auto md:w-fit md:gap-12 md:text-right">
            {clocks.map((c) => (
              <div key={c.city}>
                <p className="label text-cream/55">
                  {c.city} · {lang === "en" ? "Local time" : "Hora local"}
                </p>
                <LiveClock timeZone={c.tz} className="display mt-2 text-xl uppercase leading-[1.1] md:text-[1.75rem]" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
