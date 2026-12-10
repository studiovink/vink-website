import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BeforeAfterSlider } from "@/components/interactive/BeforeAfterSlider";
import { LiveSites } from "@/components/interactive/LiveSites";
import { MediaSlot } from "@/components/media/MediaSlot";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { PillLink } from "@/components/ui/Button";
import { getProject, productionTypeLabels, visibleProjects } from "@/content/projects";
import { specialties } from "@/content/site";
import { href, type Lang } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

// Con Cache Components se necesita al menos un parámetro; si aún no hay
// proyectos, el marcador responde 404.
export function generateStaticParams() {
  return visibleProjects.length ? visibleProjects.map((p) => ({ slug: p.slug })) : [{ slug: "__pendiente__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.summary[await getLang()] };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const lang = await getLang();
  return (
    <Suspense fallback={<div className="min-h-[100svh] bg-ink-2" />}>
      {params.then(({ slug }) => (
        <ProjectContent slug={slug} lang={lang} />
      ))}
    </Suspense>
  );
}

function ProjectContent({ slug, lang }: { slug: string; lang: Lang }) {
  const project = getProject(slug);
  if (!project) notFound();

  const en = lang === "en";
  const h = (p: string) => href(lang, p);
  const index = visibleProjects.indexOf(project);
  const next = visibleProjects[(index + 1) % visibleProjects.length];
  const categories = project.categories.map((c) => specialties.find((s) => s.slug === c)?.name).filter(Boolean);
  const whatWeDid = project.whatWeDid[lang];

  return (
    <article>
      <header className="bg-ink-2 pb-16 pt-36 text-cream md:pt-44">
        <div className="container-vink">
          <Link href={h("/work")} className="text-sm text-cream/75 hover:text-cream">
            ← {en ? "Our Work" : "Proyectos"}
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.isConcept && (
              <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wider text-burgundy">
                {en ? "Concept project" : "Proyecto conceptual"}
              </span>
            )}
            {project.productionTypes?.map((t) => (
              <span key={t} className="rounded-full border border-cream/25 px-3 py-1 text-xs uppercase tracking-wider">
                {productionTypeLabels[t][lang]}
              </span>
            ))}
          </div>
          <h1 className="display mt-6 text-giant">
            <MaskLines lines={[project.title]} />
          </h1>
          <dl className="mt-10 grid gap-6 border-t border-cream/15 pt-6 text-sm md:grid-cols-3">
            <div>
              <dt className="text-cream/60">{en ? "Brand" : "Marca"}</dt>
              <dd className="mt-1 text-base">
                {project.client ?? (en ? "Concept brand created by VINK" : "Marca conceptual creada por VINK")}
              </dd>
            </div>
            <div>
              <dt className="text-cream/60">{en ? "Specialty" : "Especialidad"}</dt>
              <dd className="mt-1 text-base">{categories.join(", ")}</dd>
            </div>
            {whatWeDid.length > 0 && (
              <div>
                <dt className="text-cream/60">{en ? "What we did" : "Qué hicimos"}</dt>
                <dd className="mt-1 text-base">{whatWeDid.join(", ")}</dd>
              </div>
            )}
          </dl>
        </div>
      </header>

      <div className="container-vink pt-12">
        {project.live ? (
          <Reveal>
            <LiveSites only={project.slug} />
          </Reveal>
        ) : (
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:aspect-[16/8]">
              <MediaSlot id={project.cover} fill parallax priority sizes="100vw" />
            </div>
          </Reveal>
        )}
      </div>

      <section className="container-vink grid gap-10 py-20 md:py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="label text-cream/55">{en ? "The concept" : "El concepto"}</p>
        </Reveal>
        <Reveal className="space-y-5 text-lg leading-relaxed text-cream/65 lg:col-span-8">
          <p className="display text-title text-cream">{project.summary[lang]}</p>
          <p>{project.concept[lang]}</p>
          {project.live && (
            <div className="pt-4">
              <PillLink href={project.live} variant="burgundy" target="_blank" rel="noopener noreferrer">
                {en ? "Open the live site" : "Abrir el sitio en vivo"}
              </PillLink>
            </div>
          )}
        </Reveal>
      </section>

      {project.beforeAfter && (
        <section className="container-vink pb-20 md:pb-28">
          <BeforeAfterSlider
            before={<MediaSlot id={project.beforeAfter.before} sizes="100vw" />}
            after={<MediaSlot id={project.beforeAfter.after} sizes="100vw" quiet />}
            beforeLabel={en ? "Starting material" : "Material inicial"}
            afterLabel={en ? "Final creative concept" : "Concepto creativo final"}
          />
        </section>
      )}

      {project.gallery.length > 0 && (
        <section className="container-vink grid gap-4 pb-20 md:grid-cols-2 md:pb-28">
          {project.gallery.map((id, i) => (
            <Reveal key={`${id}-${i}`} className="overflow-hidden rounded-2xl" delay={(i % 2) * 0.08}>
              <MediaSlot id={id} sizes="(min-width: 768px) 50vw, 100vw" />
            </Reveal>
          ))}
        </section>
      )}

      {project.links && project.links.length > 0 && (
        <section className="container-vink flex flex-wrap gap-3 pb-20">
          {project.links.map((l) =>
            l.url.startsWith("/") ? (
              <PillLink key={l.url} href={h(l.url)} variant="light">
                {l.label[lang]}
              </PillLink>
            ) : (
              <PillLink key={l.url} href={l.url} variant="dark" target="_blank" rel="noopener noreferrer">
                {l.label[lang]}
              </PillLink>
            ),
          )}
        </section>
      )}

      <section className="bg-charcoal py-20 text-cream md:py-28">
        <div className="container-vink flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          {next && next.slug !== project.slug ? (
            <Link href={h(`/work/${next.slug}`)} className="group">
              <p className="text-sm text-cream/60">{en ? "Next project" : "Siguiente proyecto"}</p>
              <p className="display mt-2 text-headline transition-colors group-hover:text-cream/60">{next.title} →</p>
            </Link>
          ) : (
            <p className="display text-headline">
              {en ? "Could your brand be our next project?" : "¿Tu marca podría ser nuestro próximo proyecto?"}
            </p>
          )}
          <PillLink href={h("/#contact")}>{en ? "Let's talk about your project" : "Hablemos de tu proyecto"}</PillLink>
        </div>
      </section>
    </article>
  );
}
