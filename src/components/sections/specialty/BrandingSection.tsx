import { MediaSwitcher } from "@/components/interactive/MediaSwitcher";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/motion/Reveal";
import type { AssetId } from "@/content/assets";
import { getAsset, type AssetId as Id } from "@/content/assets";
import { getServicePage } from "@/content/service-pages";
import type { L } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { cn } from "@/lib/cn";
import { Closing, SpecialtyIntro, WhatIs } from "./parts";
import { themes } from "./theme";

const allApplications: { key: string; label: L; caption: L; asset: AssetId }[] = [
  { key: "packaging", label: { es: "Empaques", en: "Packaging" }, caption: { es: "ZUNVO · Animación del empaque", en: "ZUNVO · Packaging animation" }, asset: "branding.app.packaging" },
  { key: "labels", label: { es: "Etiquetas", en: "Labels" }, caption: { es: "CRUJE · Etiqueta de pepinillos", en: "CRUJE · Pickle jar label" }, asset: "branding.app.labels" },
  { key: "social", label: { es: "Redes sociales", en: "Social media" }, caption: { es: "RUIDO · Video UGC para redes", en: "RUIDO · UGC video for social" }, asset: "branding.app.social" },
  { key: "cards", label: { es: "Tarjetas", en: "Business cards" }, caption: { es: "RUIDO · Tarjetas de presentación", en: "RUIDO · Business cards" }, asset: "branding.app.cards" },
  { key: "menus", label: { es: "Menús", en: "Menus" }, caption: { es: "FUSO · Menú", en: "FUSO · Menu" }, asset: "branding.app.menus" },
  { key: "stationery", label: { es: "Papelería", en: "Stationery" }, caption: { es: "The Sunday Club · Papelería", en: "The Sunday Club · Stationery" }, asset: "branding.app.stationery" },
];

/* Solo se muestran las aplicaciones que ya tienen imagen (si ninguna, todas como espacio reservado). */
const withMedia = allApplications.filter((a) => getAsset(a.asset as Id).src);
const applications = withMedia.length ? withMedia : allApplications;

/** 07 — Branding: Brand Identity y Brand Applications. */
export async function BrandingSection() {
  const lang = await getLang();
  const page = getServicePage("branding", lang)!;
  const t = themes.ink2;
  const [identity, apps] = page.offerings;

  return (
    <section id="branding" className={cn("space-y-24 py-24 md:space-y-36 md:py-36", t.bg, t.text)}>
      <SpecialtyIntro page={page} index={7} theme={t} />
      <WhatIs page={page} theme={t} />

      {/* Brand Identity */}
      <div className="container-vink grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className={cn("label", t.accent)}>01 — {identity.subtitle}</p>
          <h3 className="display mt-4 text-giant">{identity.title}</h3>
          <p className={cn("mt-5 text-lg leading-relaxed", t.muted)}>{identity.text}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {identity.includes?.map((i) => (
              <li key={i} className={cn("rounded-full border px-3.5 py-1.5 text-sm", t.chip)}>
                {i}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="overflow-hidden rounded-2xl lg:col-span-7" delay={0.1}>
          <div className="relative aspect-video">
            <MediaSlot id="branding.identity" fill parallax sizes="(min-width: 1024px) 58vw, 100vw" />
          </div>
        </Reveal>
      </div>

      {/* Brand Applications */}
      <div className="container-vink">
        <Reveal className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className={cn("label", t.accent)}>02 — {apps.subtitle}</p>
            <h3 className="display mt-4 text-giant">{apps.title}</h3>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-10">
            <p className={cn("text-lg leading-relaxed", t.muted)}>{apps.text}</p>
            {apps.note && <p className={cn("mt-3 text-sm italic", t.muted)}>{apps.note}</p>}
          </div>
        </Reveal>
        <Reveal className="mt-12" delay={0.1}>
          <MediaSwitcher
            tone="dark"
            items={applications.map((a) => ({
              key: a.key,
              label: a.label[lang],
              // Cada pieza en su formato real (3:4), centrada y con una línea de descripción.
              media: (
                <figure>
                  <div className="flex h-[min(72vh,640px)] items-center justify-center rounded-2xl bg-ink-3 p-3 md:p-6">
                    <div
                      className="relative h-full max-w-full overflow-hidden rounded-xl"
                      style={{ aspectRatio: getAsset(a.asset as Id).ratio.replace(":", " / ") }}
                    >
                      <MediaSlot id={a.asset} fill sizes="(min-width: 1024px) 30vw, 80vw" />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center text-sm text-cream/60">{a.caption[lang]}</figcaption>
                </figure>
              ),
            }))}
          />
        </Reveal>
      </div>

      <Closing page={page} theme={t} />
    </section>
  );
}
