import type { Metadata } from "next";
import { NumaLogo } from "@/components/brand/NumaLogo";
import { ContactForm } from "@/components/contact/ContactForm";
import { FocusCarousel } from "@/components/interactive/FocusCarousel";
import { ServiceAccordion } from "@/components/interactive/ServiceAccordion";
import { MediaSlot } from "@/components/media/MediaSlot";
import { BlurText } from "@/components/motion/BlurText";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { WordReveal } from "@/components/motion/WordReveal";
import { FramedReveal, HeroBackdrop, HeroFade, Nudge, RiseWords } from "@/components/numa/NumaMotion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getAsset } from "@/content/assets";
import { numaContent } from "@/content/numa";
import { cn } from "@/lib/cn";
import { getLang } from "@/lib/lang";
import { site, whatsappUrl } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const numa = numaContent(lang);
  return {
    title: {
      absolute: `${numa.name} — ${lang === "en" ? "Property marketing in Los Cabos and Guadalajara" : "Marketing inmobiliario en Los Cabos y Guadalajara"}`,
    },
    description: numa.metaDescription,
  };
}

/*
 * Landing de NUMA, estilo editorial blanco y negro con el verde como detalle.
 * Inicio a pantalla completa con foto; carrusel con foco central.
 */
export default async function NumaPage() {
  const lang = await getLang();
  const en = lang === "en";
  const numa = numaContent(lang);
  // Si las fotos de propiedades son conceptuales (IA), se aclara en la página.
  const conceptImages = [...numa.segments.items, ...numa.markets.items, ...numa.markets.items.flatMap((m) => m.zones)].some((x) => {
    const a = getAsset(x.media);
    return a.src && a.isConcept;
  });

  return (
    <>
      {/* Inicio */}
      <section aria-label={numa.name} className="relative isolate overflow-hidden bg-charcoal text-white">
        <HeroBackdrop>
          <MediaSlot id={getAsset(numa.hero.media).src ? numa.hero.media : "numa.hero.still"} fill priority focus="55% 50%" />
        </HeroBackdrop>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/10 to-black/30" />
        <HeroFade className="container-vink grid min-h-[100svh] grid-rows-[1fr_auto] pb-8 pt-28 md:pb-12">
          <div className="flex flex-col justify-center gap-10 md:flex-row md:items-end md:justify-between">
            <h1>
              <span className="sr-only">{numa.name}</span>
              <Reveal y={40}>
                <NumaLogo variant="white" className="h-14 md:h-20" />
              </Reveal>
              <span aria-hidden className="display mt-3 block text-2xl uppercase md:text-4xl">
                <MaskLines lines={[<BlurText key="re" text="Real Estate." tint="#9caf86" />]} delay={0.2} maskClassName="block overflow-hidden px-[0.15em] -mx-[0.15em] pb-[0.1em]" />
              </span>
            </h1>
            <Reveal delay={0.3} className="text-[12px] font-medium uppercase tracking-[0.06em] text-white/80">
              Los Cabos <span className="mx-2 text-white/40">{"//"}</span> Guadalajara
            </Reveal>
          </div>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal delay={0.4} className="max-w-sm text-sm leading-relaxed text-white/85">
              {numa.hero.sub}
            </Reveal>
            <Reveal delay={0.5}>
              <a href="#selected" className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] hover:opacity-80">
                {en ? "See segments" : "Ver segmentos"} <Nudge>↓</Nudge>
              </a>
            </Reveal>
          </div>
        </HeroFade>
      </section>

      {/* About us */}
      <section id="about" className="scroll-mt-20 bg-numa-soft py-24 md:py-32">
        <div className="container-vink grid gap-14 lg:grid-cols-12 lg:items-center">
          {/* La planta 3D muestra que también hacemos renders; escuadras como el carrusel. */}
          <figure className="lg:col-span-5">
            <FramedReveal brackets>
              <div className="relative aspect-[4/3]">
                <MediaSlot id={numa.renders.media} fill quiet sizes="(min-width: 1024px) 40vw, 100vw" />
              </div>
            </FramedReveal>
            <figcaption className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-charcoal/55">
              <span aria-hidden className="h-px w-2.5 bg-numa" />
              {numa.renders.caption}
            </figcaption>
          </figure>
          <div className="flex flex-col justify-center lg:col-span-6 lg:col-start-7">
            <p className="label text-numa">{numa.about.label}</p>
            <WordReveal as="p" text={numa.about.statement} className="display mt-6 text-headline" wordClassName="text-charcoal" />
            <Reveal delay={0.2} className="mt-10 border-t border-charcoal/15 pt-6">
              <p className="label text-numa">{numa.renders.label}</p>
              <h2 className="display mt-3 text-title">{numa.renders.title}</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-charcoal/65">{numa.renders.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Segmentos: carrusel con foco central */}
      <section id="selected" className="scroll-mt-20 bg-charcoal py-24 text-white md:py-32">
        <div className="container-vink">
          <SectionLabel index={1} dotClass="bg-numa text-white">{numa.segments.label}</SectionLabel>
          <RiseWords text={numa.segments.title} className="display mt-8 max-w-4xl text-headline" />
        </div>
        <div className="mt-16">
          <FocusCarousel
            items={numa.segments.items.map((s) => ({
              key: s.key,
              title: s.title,
              text: s.text,
              media: <MediaSlot id={s.media} fill quiet sizes="(min-width: 768px) 30rem, 62vw" />,
            }))}
          />
        </div>
      </section>

      {/* Servicios */}
      <section id="services" className="scroll-mt-20 bg-white py-24 md:py-32">
        <div className="container-vink">
          <SectionLabel index={2} tone="light" dotClass="bg-numa text-white">
            {numa.services.label}
          </SectionLabel>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <RiseWords text={numa.services.title} className="display text-headline" />
                <Reveal delay={0.3}>
                  <p className="mt-5 max-w-sm text-base leading-relaxed text-charcoal/60">{numa.promise}</p>
                </Reveal>
                {/* Además del marketing: asesores que venden la propiedad */}
                <Reveal delay={0.4} className="mt-10 max-w-sm rounded-2xl bg-numa-soft p-6">
                  <p className="label text-numa">{numa.sales.label}</p>
                  <p className="display mt-3 text-title">{numa.sales.title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-charcoal/65">{numa.sales.text}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.06em] text-charcoal transition-opacity hover:opacity-70"
                  >
                    {numa.sales.cta} <span aria-hidden>→</span>
                  </a>
                </Reveal>
              </div>
            </div>
            <div className="lg:col-span-8">
              <ServiceAccordion
                items={numa.services.items.map((s) => ({
                  key: s.title,
                  title: s.title,
                  subtitle: s.subtitle,
                  content: <p className="max-w-2xl text-base leading-relaxed text-charcoal/65">{s.text}</p>,
                }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flash tours y anuncios: videos verticales con el tipo de producción de NUMA */}
      <section id="films" className="scroll-mt-20 overflow-hidden bg-charcoal py-24 text-white md:py-32">
        <div className="container-vink">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel index={3} dotClass="bg-numa text-white">{numa.films.label}</SectionLabel>
              <RiseWords text={numa.films.title} className="display mt-10 text-headline" />
            </div>
            <Reveal delay={0.3} className="lg:col-span-4 lg:col-start-9">
              <p className="max-w-sm text-base leading-relaxed text-white/70">{numa.films.text}</p>
            </Reveal>
          </div>
          {/* En celular: fila deslizable. Desde sm: cuadrícula con una columna desfasada hacia abajo
              (translate, para que las filas no se separen); el padding inferior deja espacio al desfase. */}
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 py-4 [scrollbar-width:none] sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:p-0 sm:pb-16 md:pb-28 lg:mx-auto lg:max-w-5xl lg:grid-cols-3 lg:gap-8">
            {numa.films.items.map((f, i) => (
              <figure
                key={f.key}
                className={cn(
                  "w-[64%] shrink-0 snap-start sm:w-auto",
                  i % 2 === 1 && "sm:translate-y-16 md:translate-y-28",
                  i % 3 === 1 ? "lg:translate-y-28" : "lg:translate-y-0",
                )}
              >
                <FramedReveal brackets>
                  <div className="relative aspect-[9/16]">
                    <MediaSlot id={f.media} fill sizes="(min-width: 1024px) 320px, (min-width: 640px) 45vw, 64vw" />
                  </div>
                </FramedReveal>
                <figcaption className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-white/60">
                  <span aria-hidden className="h-px w-2.5 bg-[#9caf86]" />
                  {f.title}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Mercados */}
      <section id="markets" className="scroll-mt-20 bg-numa-soft py-24 md:py-32">
        <div className="container-vink">
          <SectionLabel index={4} tone="light" dotClass="bg-numa text-white">
            {numa.markets.label}
          </SectionLabel>
          <RiseWords text={numa.markets.title} className="display mt-10 text-headline" />
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-4">
            {numa.markets.items.map((m, i) => (
              <Reveal key={m.key} delay={i * 0.08}>
                <article className="group">
                  <FramedReveal>
                    <div className="transition-transform duration-[1200ms] ease-vink group-hover:scale-[1.03] motion-reduce:transition-none">
                      <div className="relative aspect-video">
                        <MediaSlot id={m.media} fill parallax sizes="(min-width: 768px) 50vw, 100vw" />
                      </div>
                    </div>
                  </FramedReveal>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="display text-3xl uppercase">{m.name}</h3>
                    <p className="text-[11px] uppercase tracking-[0.06em] text-charcoal/50">{m.region}</p>
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-charcoal/65">{m.text}</p>
                  {m.zones.some((z) => getAsset(z.media).src) && (
                    <ul className={`mt-6 grid gap-2 ${m.zones.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
                      {m.zones.map((z, j) => (
                        <li key={z.key} className="group/zone">
                          <Reveal delay={0.15 + j * 0.1} y={36}>
                            <div className="relative aspect-[4/5] overflow-hidden">
                              <div className="absolute inset-0 transition-transform duration-[900ms] ease-vink group-hover/zone:scale-[1.07] motion-reduce:transition-none">
                                <MediaSlot id={z.media} fill quiet sizes="(min-width: 768px) 12vw, 45vw" />
                              </div>
                            </div>
                            <p className="mt-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.06em] text-charcoal/60 transition-colors duration-500 group-hover/zone:text-charcoal">
                              <span aria-hidden className="h-px w-2.5 bg-numa transition-[width] duration-500 ease-vink group-hover/zone:w-6" />
                              {z.kind[lang]}
                            </p>
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
          {conceptImages && (
            <p className="mt-10 text-xs text-charcoal/50">
              {en
                ? "Concept images for illustration purposes. Each project is photographed at the real property."
                : "Imágenes conceptuales con fines ilustrativos. Cada proyecto se fotografía en la propiedad real."}
            </p>
          )}
        </div>
      </section>

      {/* Contacto */}
      <section id="contact" className="scroll-mt-20 bg-charcoal py-24 text-white md:py-32">
        <div className="container-vink grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel index={5} dotClass="bg-numa text-white">{numa.contact.label}</SectionLabel>
            <RiseWords text="Let's work together." className="display mt-10 text-giant" />
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">{numa.contact.text}</p>
            <ul className="mt-10 space-y-3 border-t border-white/15 pt-6 text-sm">
              {site.contact.whatsapp.map((w) => (
                <li key={w.number} className="flex justify-between gap-4">
                  <span className="uppercase tracking-[0.04em] text-white/55">WhatsApp · {w.name}</span>
                  <a
                    href={whatsappUrl(w.number, en ? `Hi ${w.name}, I want to promote a property with NUMA Real Estate.` : `Hola ${w.name}, quiero promocionar una propiedad con NUMA Real Estate.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-numa-light"
                  >
                    {w.display} ↗
                  </a>
                </li>
              ))}
              <li className="flex justify-between gap-4">
                <span className="uppercase tracking-[0.04em] text-white/55">Email</span>
                <a href={`mailto:${site.contact.email}`} className="hover:text-numa-light">
                  {site.contact.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-12">
            <ContactForm defaultService="numa-real-estate" brand="numa" />
          </div>
        </div>
      </section>
    </>
  );
}
