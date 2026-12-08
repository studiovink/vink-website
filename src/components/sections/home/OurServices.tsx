import { ScrollDrift } from "@/components/fx/ScrollDrift";
import { HoverPreviewList } from "@/components/interactive/HoverPreviewList";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";
import { getSpecialtiesDetail } from "@/content/services";
import { href as toHref } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { serviceHref } from "@/content/site";

/** 05 — Our Services: lista editorial con vista previa que sigue al cursor. */
export async function OurServices() {
  const lang = await getLang();
  const { services } = homeContent(lang);
  return (
    <section id="services" className="bg-ink-2 py-24 md:py-32">
      <div className="container-vink">
        <SectionLabel index={4}>{lang === "en" ? "What we do" : "Lo que hacemos"}</SectionLabel>
        <Reveal>
          <ScrollDrift from="0%" to="10%">
            <h2 className="display mt-10 text-giant uppercase">{lang === "en" ? "Services/" : "Servicios/"}</h2>
          </ScrollDrift>
          <p className="mt-5 max-w-md text-base text-cream/65">{services.aside.replace(/^— /, "")}</p>
        </Reveal>

        <div className="mt-14">
          <HoverPreviewList
            rows={getSpecialtiesDetail(lang).map((s, i) => ({
              key: s.slug,
              href: toHref(lang, serviceHref(s.slug)),
              index: i + 1,
              title: s.name,
              description: s.tagline,
              tags: [...s.offerings.map((o) => o.split(" — ")[0]), s.engagement],
              preview: <MediaSlot id={s.image} quiet sizes="14rem" />,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
