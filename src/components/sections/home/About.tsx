import { Parallax } from "@/components/fx/Parallax";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { PillLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeContent } from "@/content/home";
import { href as toHref } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { cn } from "@/lib/cn";

const cardTones = [
  "text-cream ring-1 ring-white/12",
  "bg-burgundy text-cream",
  "text-cream ring-1 ring-white/12",
  "text-cream ring-1 ring-white/12",
];

/** 03 — About Us: quiénes somos, qué nos hace diferentes y Meet the Founders. */
export async function About() {
  const lang = await getLang();
  const { about, meetFounders } = homeContent(lang);
  return (
    <section id="about" className="bg-ink text-cream">
      <div className="container-vink py-24 md:py-36">
        <SectionLabel index={2}>{about.label}</SectionLabel>
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <WordReveal
            lead={about.lead}
            text={about.statement}
            className="display text-headline uppercase lg:col-span-11"
            leadClassName="text-cream/50"
            wordClassName="text-cream"
          />
        </div>

        <div className="mt-20 grid gap-12 md:mt-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl lg:sticky lg:top-28">
              <Parallax className="aspect-[4/5]">
                <MediaSlot id={meetFounders.together} fill sizes="(min-width: 1024px) 40vw, 100vw" />
              </Parallax>
            </div>
          </Reveal>

          <div className="flex flex-col lg:col-span-7">
            <Reveal className="max-w-2xl space-y-5 text-lg leading-relaxed text-cream/80 md:text-xl">
              {about.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="display pt-2 text-3xl text-cream md:text-4xl">{about.closing}</p>
            </Reveal>

            <ul className="mt-12 grid gap-3 sm:grid-cols-2">
              {about.differentiators.map((d, i) => (
                <li key={d.n}>
                  <Reveal delay={i * 0.08} className={cn("h-full rounded-xl p-6", cardTones[i])}>
                    <p className="display text-6xl leading-none">
                      {d.n}
                      <span className="ml-1 text-2xl opacity-60">/04</span>
                    </p>
                    <h3 className="display mt-5 text-2xl leading-none">{d.title}</h3>
                    <p className="mt-2 text-sm opacity-80">{d.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <PillLink href={toHref(lang, "/#contact")} variant="light">
                Start a project
              </PillLink>
            </div>
          </div>
        </div>
      </div>

      {/* Meet the Founders */}
      <div id="founders" className="bg-ink-2 py-24 text-cream md:py-36">
        <div className="container-vink">
          <SectionLabel>{meetFounders.label}</SectionLabel>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-10">
              <WordReveal text={meetFounders.title} className="display text-giant uppercase" />
              <Reveal>
                <p className="mt-8 max-w-3xl text-lg leading-relaxed text-cream/80 md:text-xl">{meetFounders.intro}</p>
              </Reveal>
            </div>
          </div>

          <ul className="mt-16 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
            {meetFounders.people.map((f, i) => (
              <li key={f.name} className={cn(i === 1 && "md:mt-24")}>
                <Reveal delay={i * 0.1}>
                  <article className="group">
                    <div className="relative overflow-hidden rounded-2xl">
                      <div className="transition-transform duration-[1000ms] ease-vink group-hover:scale-[1.04] motion-reduce:transition-none">
                        <MediaSlot id={f.image} sizes="(min-width: 768px) 45vw, 100vw" />
                      </div>
                      <span className="absolute left-5 top-5 rounded-full bg-burgundy px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-cream">
                        0{i + 1} — {f.role}
                      </span>
                    </div>
                    <h3 className="display mt-6 text-mega uppercase leading-[0.8] transition-colors duration-500 group-hover:text-cream/60">
                      {f.name}
                    </h3>
                    <p className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-cream/50">{f.role}</p>
                    <div className="mt-5 space-y-4 text-base leading-relaxed text-cream/80 md:text-lg">
                      {f.bio.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-20 grid gap-8 border-t border-cream/15 pt-12 md:mt-28 lg:grid-cols-12 lg:items-end">
            <p className="display text-headline lg:col-span-7">{meetFounders.closingTitle}</p>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-cream/80">{meetFounders.closing}</p>
              <p className="display mt-6 text-3xl text-cream/50">Think with Vink.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
