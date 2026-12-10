import type { Metadata } from "next";
import { Suspense } from "react";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/Button";
import { WorkBrowser, WorkBrowserFallback } from "@/components/work/WorkBrowser";
import { homeContent } from "@/content/home";
import { visibleProjects } from "@/content/projects";
import { href } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: lang === "en" ? "Our Work" : "Proyectos",
    description:
      lang === "en"
        ? "VINK Creative Studio portfolio: visual production and AI, branding, websites and social content."
        : "Portafolio de VINK Creative Studio: producción visual e IA, branding, sitios web y contenido para redes sociales.",
  };
}

export default async function WorkPage() {
  const lang = await getLang();
  const { work } = homeContent(lang);
  const en = lang === "en";

  return (
    <>
      <section className="bg-ink pb-24 pt-36 md:pb-36 md:pt-44">
        <div className="container-vink">
          <p className="label text-cream/55">
            {en ? "Selected work · Creative projects · Made by VINK" : "Trabajo seleccionado · Proyectos creativos · Hecho por VINK"}
          </p>
          <h1 className="display mt-4 text-mega text-cream">
            <MaskLines lines={[en ? "Our Work" : "Proyectos"]} />
          </h1>
          <Reveal className="mt-8 grid gap-6 md:grid-cols-2">
            <p className="display text-title text-cream/50">{work.title}</p>
            <p className="max-w-xl text-lg leading-relaxed text-cream/65">
              {en
                ? "Every project is a chance to explore new possibilities and turn an idea into something visually extraordinary. The brands shown are concepts created by VINK."
                : "Cada proyecto es una oportunidad para explorar nuevas posibilidades y transformar una idea en algo visualmente extraordinario. Las marcas que ves son conceptos creados por VINK."}
            </p>
          </Reveal>

          <div className="mt-16">
            <Suspense fallback={<WorkBrowserFallback projects={visibleProjects} />}>
              <WorkBrowser projects={visibleProjects} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-burgundy py-24 text-cream md:py-32">
        <div className="container-vink flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="display max-w-3xl text-headline">{work.cta}</h2>
          <PillLink href={href(lang, "/#contact")}>{en ? "Let's talk about your project" : "Hablemos de tu proyecto"}</PillLink>
        </div>
      </section>
    </>
  );
}
