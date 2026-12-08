import { MediaSwitcher } from "@/components/interactive/MediaSwitcher";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/motion/Reveal";
import type { AssetId } from "@/content/assets";
import { getAsset, type AssetId as Id } from "@/content/assets";
import { getServicePage } from "@/content/service-pages";
import type { L } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { cn } from "@/lib/cn";
import { Closing, SpecialtyIntro } from "./parts";
import { themes } from "./theme";

type Application = {
  key: string;
  label: L;
  /** Aclaración entre paréntesis junto al nombre de la pestaña. */
  note?: L;
  caption: L;
  /** Una pieza, o varias lado a lado (con su nombre debajo en `parts`). */
  assets: AssetId[];
  parts?: L[];
};

const allApplications: Application[] = [
  { key: "packaging", label: { es: "Empaques", en: "Packaging" }, caption: { es: "ZUNVO · Animación del empaque", en: "ZUNVO · Packaging animation" }, assets: ["branding.app.packaging"] },
  { key: "labels", label: { es: "Etiquetas", en: "Labels" }, caption: { es: "PEPI · Etiqueta de pepinillos", en: "PEPI · Pickle jar label" }, assets: ["branding.app.labels"] },
  { key: "social", label: { es: "Redes sociales", en: "Social media" }, caption: { es: "RUIDO · Video UGC para redes", en: "RUIDO · UGC video for social" }, assets: ["branding.app.social"] },
  {
    key: "mockups",
    label: { es: "Mockups", en: "Mockups" },
    note: { es: "tarjetas, menús y papelería", en: "business cards, menus & stationery" },
    caption: { es: "RUIDO · FUSO · The Sunday Club", en: "RUIDO · FUSO · The Sunday Club" },
    assets: ["branding.app.cards", "branding.app.menus", "branding.app.stationery"],
    parts: [
      { es: "Tarjetas · RUIDO", en: "Business cards · RUIDO" },
      { es: "Menú · FUSO", en: "Menu · FUSO" },
      { es: "Papelería · The Sunday Club", en: "Stationery · The Sunday Club" },
    ],
  },
];

/* Solo se muestran las aplicaciones que ya tienen imagen (si ninguna, todas como espacio reservado). */
const withMedia = allApplications.filter((a) => a.assets.some((id) => getAsset(id as Id).src));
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

      {/* Brand Identity */}
      <div className="container-vink grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className={cn("label", t.accent)}>01 — {identity.subtitle}</p>
          <h3 className="display mt-4 text-giant">{identity.title}</h3>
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
          </div>
        </Reveal>
        <Reveal className="mt-12" delay={0.1}>
          <MediaSwitcher
            tone="dark"
            items={applications.map((a) => ({
              key: a.key,
              label: a.label[lang],
              note: a.note?.[lang],
              // Cada pieza en su formato real (3:4), centrada y con una línea de descripción.
              media: (
                <figure>
                  {a.assets.length === 1 ? (
                    <div className="flex h-[min(72vh,640px)] items-center justify-center rounded-2xl bg-ink-3 p-3 md:p-6">
                      <div
                        className="relative h-full max-w-full overflow-hidden rounded-xl"
                        style={{ aspectRatio: getAsset(a.assets[0] as Id).ratio.replace(":", " / ") }}
                      >
                        <MediaSlot id={a.assets[0]} fill sizes="(min-width: 1024px) 30vw, 80vw" />
                      </div>
                    </div>
                  ) : (
                    <div className="flex min-h-[min(72vh,640px)] items-center justify-center gap-2 rounded-2xl bg-ink-3 p-3 md:gap-4 md:p-6">
                      {a.assets.map((id, k) => (
                        <div key={id} className="min-w-0 flex-1">
                          <div
                            className="relative w-full overflow-hidden rounded-xl"
                            style={{ aspectRatio: getAsset(id as Id).ratio.replace(":", " / ") }}
                          >
                            <MediaSlot id={id} fill sizes="(min-width: 1024px) 18vw, 30vw" />
                          </div>
                          {a.parts?.[k] && <p className="mt-2 text-center text-[11px] leading-snug text-cream/60 md:text-xs">{a.parts[k][lang]}</p>}
                        </div>
                      ))}
                    </div>
                  )}
                  {a.assets.length === 1 && <figcaption className="mt-3 text-center text-sm text-cream/60">{a.caption[lang]}</figcaption>}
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
