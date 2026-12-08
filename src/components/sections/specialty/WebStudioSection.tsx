import { Reveal } from "@/components/motion/Reveal";
import { LiveSites } from "@/components/interactive/LiveSites";
import { getServicePage } from "@/content/service-pages";
import { getLang } from "@/lib/lang";
import { cn } from "@/lib/cn";
import { Closing, SpecialtyIntro } from "./parts";
import { themes } from "./theme";

/** 08 — Web Studio: Landing Pages, Business Websites y Digital Catalogs. */
export async function WebStudioSection() {
  const lang = await getLang();
  const page = getServicePage("web-studio", lang)!;
  const t = themes.ink;

  return (
    <section id="web-studio" className={cn("space-y-24 py-24 md:space-y-36 md:py-36", t.bg, t.text)}>
      <SpecialtyIntro page={page} index={8} theme={t} media={<LiveSites />} />

      {/* Tres soluciones como tarjetas */}
      <div className="container-vink">
        <Reveal>
          <h3 className="display text-giant">{page.offeringsTitle}</h3>
        </Reveal>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {page.offerings.map((o, i) => (
            <li key={o.title}>
              <Reveal
                delay={i * 0.08}
                className={cn(
                  "group flex h-full flex-col rounded-2xl p-7 transition-colors duration-500 md:p-9",
                  i === 1 ? "bg-burgundy text-cream" : "text-cream ring-1 ring-white/12 hover:bg-white/[0.03]",
                )}
              >
                <span className="display text-6xl opacity-40">0{i + 1}</span>
                <h4 className="display mt-6 text-4xl leading-none">{o.title}</h4>
                <p className={cn("mt-2 text-sm font-semibold uppercase tracking-[0.08em]", i === 1 ? "text-cream/80" : "text-cream/60")}>{o.subtitle}</p>
                {/* Qué es, para qué sirve y un ejemplo */}
                <p className={cn("mt-5 flex-1 text-[15px] leading-relaxed", i === 1 ? "text-cream/85" : "text-cream/70")}>{o.text}</p>
                <ul className="mt-6 space-y-2 border-t border-current/15 pt-5">
                  {o.includes?.slice(0, 3).map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm">
                      <span aria-hidden className={i === 1 ? "text-cream" : "text-cream/50"}>
                        ✓
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Closing page={page} theme={t} />
    </section>
  );
}
