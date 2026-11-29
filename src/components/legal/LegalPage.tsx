import type { LegalDocument } from "@/content/legal";
import type { Lang } from "@/lib/i18n";

export function LegalPage({ doc, lang }: { doc: LegalDocument; lang: Lang }) {
  const en = lang === "en";
  return (
    <article className="container-vink pb-24 pt-36 md:pb-32 md:pt-44">
      <header className="max-w-3xl">
        <p className="label text-cream/55">{doc.eyebrow}</p>
        <h1 className="display mt-4 text-giant text-cream">{doc.title}</h1>
        <p className="mt-6 text-sm text-cream/65">
          {en ? "Last updated" : "Última actualización"}: {doc.updatedAt ?? (en ? "pending publication" : "pendiente de publicación")}
        </p>
      </header>

      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <nav aria-label={en ? "Contents" : "Contenido"} className="hidden lg:col-span-3 lg:block">
          <ol className="sticky top-28 space-y-2 border-l border-cream-deep pl-5 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-cream/65 hover:text-cream/60">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-2xl text-base leading-relaxed text-cream lg:col-span-8 lg:col-start-5">
          <div className="space-y-5 text-lg">
            {doc.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} className="mt-14 scroll-mt-28">
              <h2 className="display text-title text-cream/50">{s.title}</h2>
              <div className="mt-4 space-y-4">
                {s.body?.map((p) => <p key={p}>{p}</p>)}
                {s.pending && <Pending label={en ? "To be completed: " : "Pendiente de completar: "}>{s.pending}</Pending>}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

/** Marca visible de contenido legal que falta completar antes del lanzamiento. */
function Pending({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-burgundy bg-ink-3 px-4 py-3 text-sm text-cream/65">
      <span className="font-semibold text-cream/50">{label}</span>
      {children}
    </p>
  );
}
