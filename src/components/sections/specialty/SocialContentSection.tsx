import { LightboxGallery } from "@/components/interactive/Lightbox";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import type { AssetId } from "@/content/assets";
import { getServicePage } from "@/content/service-pages";
import type { L } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { cn } from "@/lib/cn";
import { Closing, Offerings, SpecialtyIntro } from "./parts";
import { themes } from "./theme";

const reel = { es: "Reel", en: "Reel" };
const gallery: { id: AssetId; label: L }[] = [
  { id: "social.item.1", label: reel },
  { id: "social.item.2", label: { es: "Branding", en: "Branding" } },
  { id: "social.item.3", label: { es: "Post", en: "Post" } },
  { id: "social.item.4", label: reel },
  { id: "social.item.5", label: { es: "Foto de producto", en: "Product photo" } },
  { id: "social.item.6", label: { es: "UGC", en: "UGC" } },
];

/** 09 — Social & Content: servicio mensual personalizado + Meta Ads opcional. */
export async function SocialContentSection() {
  const lang = await getLang();
  const en = lang === "en";
  const page = getServicePage("social-content", lang)!;
  const t = themes.ink2;
  const approach = page.approach!;
  const addOn = page.addOn!;

  return (
    <section id="social-content" className={cn("space-y-24 py-24 md:space-y-36 md:py-36", t.bg, t.text)}>
      <SpecialtyIntro page={page} index={9} theme={t} />

      {/* Our approach */}
      <div className="bg-burgundy py-20 text-cream md:py-28">
        <div className="container-vink">
          <p className="label text-cream/70">{approach.eyebrow}</p>
          <WordReveal text={approach.title} className="display mt-5 text-giant" />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-4">
              {approach.aspects.map((a, i) => (
                <li key={a.title}>
                  <Reveal delay={i * 0.06} className="h-full rounded-xl bg-black/25 p-6">
                    <p className="display text-2xl text-cream">{a.title}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Offerings page={page} theme={t} />

      {/* Galería de contenido */}
      <div className="container-vink">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="display text-headline">{en ? "Content in motion." : "Contenido en movimiento."}</h3>
          <p className={cn("max-w-xs text-sm", t.muted)}>
            {en
              ? "Tap any piece to see it."
              : "Toca cualquier pieza para verla."}
          </p>
        </Reveal>
        <Reveal className="mt-10" delay={0.08}>
          <LightboxGallery
            className="columns-2 gap-3 md:columns-3 md:gap-4 [&>li]:mb-3 [&>li]:break-inside-avoid md:[&>li]:mb-4"
            items={gallery.map((g, i) => ({
              key: `${g.id}-${i}`,
              label: g.label[lang],
              thumb: (
                <div data-cursor={g.label[lang]}>
                  <MediaSlot id={g.id} videoMode="preview" quiet sizes="(min-width: 768px) 30vw, 50vw" />
                </div>
              ),
              full: <MediaSlot id={g.id} sizes="28rem" />,
            }))}
          />
        </Reveal>
      </div>

      {/* Caso real: reel de entrevista con sonido (arranca en silencio) */}
      <div className="container-vink">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
          <Reveal className="mx-auto w-full max-w-[22rem] md:col-span-5 md:max-w-[24rem] lg:col-span-4 lg:col-start-2">
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl">
              <MediaSlot id="social.interview.gris" fill sizes="(min-width: 768px) 24rem, 22rem" />
            </div>
          </Reveal>
          <div className="md:col-span-7 lg:col-span-5 lg:col-start-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">
              {en ? "Interview reel" : "Reel de entrevista"}
            </p>
            <WordReveal
              text={en ? "6 questions for Dr. Gris." : "6 preguntas a la Dra. Gris."}
              className="display mt-4 text-headline"
            />
            <Reveal delay={0.1}>
              <p className={cn("mt-6 max-w-md text-base leading-relaxed", t.muted)}>
                {en
                  ? "An interview format for Dr. Griselda R. Zarazúa, a maxillofacial prosthodontist: on-screen questions, animated captions and footage from the lab. Patients’ faces are always blurred."
                  : "Formato de entrevista para la Dra. Griselda R. Zarazúa, especialista en prótesis maxilofacial: preguntas en pantalla, subtítulos animados y tomas de su trabajo en el laboratorio. Los rostros de sus pacientes siempre van difuminados."}
              </p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {(en
                  ? ["Interview", "Animated captions", "B-roll"]
                  : ["Entrevista", "Subtítulos animados", "Tomas de apoyo"]
                ).map((tag) => (
                  <li key={tag} className={cn("rounded-full border px-3.5 py-1.5 text-xs", t.chip)}>
                    {tag}
                  </li>
                ))}
              </ul>
              <p className={cn("mt-6 text-sm", t.accent)}>
                {en ? "Tap the speaker icon to hear it." : "Toca el ícono de bocina para escucharlo."}
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Meta Ads: servicio adicional, separado del mensual */}
      <div className="container-vink">
        <Reveal className="grid gap-8 rounded-2xl border border-burgundy bg-ink-3 p-8 text-cream md:grid-cols-12 md:p-12">
          <div className="md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">{addOn.eyebrow}</p>
            <h3 className="display mt-3 text-5xl md:text-6xl">{addOn.title}</h3>
          </div>
          <div className="md:col-span-7">
            <ul className="mt-6 flex flex-wrap gap-2">
              {addOn.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-cream/25 px-3.5 py-1.5 text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Closing page={page} theme={t} />
    </section>
  );
}
