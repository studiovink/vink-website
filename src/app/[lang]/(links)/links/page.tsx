import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { LangSwitch } from "@/components/i18n/LangSwitch";
import {
  GlobeIcon,
  GridIcon,
  HomeIcon,
  InstagramIcon,
  MailIcon,
  SparkIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/links/icons";
import { LinkList, type LinkItem } from "@/components/links/LinkList";
import { MediaSlot } from "@/components/media/MediaSlot";
import { getAsset } from "@/content/assets";
import { homeContent } from "@/content/home";
import { visibleProjects } from "@/content/projects";
import { site, subBrands, whatsappUrl } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: "Links",
    description:
      lang === "en"
        ? "VINK Creative Studio: WhatsApp, projects, services and NUMA Real Estate in one place."
        : "VINK Creative Studio: WhatsApp, proyectos, servicios y NUMA Real Estate en un solo lugar.",
    // Página de apoyo para la bio: Google debe mostrar la web principal, no esta.
    robots: { index: false, follow: true },
  };
}

/** Links de VINK para la bio de Instagram: /links (ES) y /en/links (EN). */
export default async function VinkLinksPage() {
  const lang = await getLang();
  const en = lang === "en";
  const h = (p: string) => href(lang, p);
  const { contact } = homeContent(lang);

  const items: LinkItem[] = [
    ...site.contact.whatsapp.map((w) => ({
      href: whatsappUrl(w.number, contact.whatsappMessage),
      label: "WhatsApp",
      sub: `${en ? "Get a quote" : "Cotiza tu proyecto"} · ${w.display.replaceAll(" ", "\u00A0")}`,
      icon: <WhatsAppIcon />,
      primary: true,
    })),
    {
      href: h("/work"),
      label: en ? "See our work" : "Ver proyectos",
      sub: en ? "Branding, websites, social and visual production" : "Branding, páginas web, redes y producción visual",
      icon: <GridIcon />,
    },
    {
      href: h("/#services"),
      label: en ? "Services" : "Servicios",
      sub: "Creative Studio · Branding · Web Studio · Social & Content",
      icon: <SparkIcon />,
    },
    {
      href: h(subBrands[0].href),
      label: subBrands[0].name,
      sub: subBrands[0].summary[lang],
      icon: <HomeIcon />,
    },
    {
      href: site.contact.instagram,
      label: "Instagram",
      sub: site.contact.instagramHandle,
      icon: <InstagramIcon />,
    },
    {
      href: site.contact.tiktok,
      label: "TikTok",
      sub: site.contact.tiktokHandle,
      icon: <TikTokIcon />,
    },
    {
      href: `mailto:${site.contact.email}`,
      label: en ? "Email" : "Correo",
      sub: site.contact.email,
      icon: <MailIcon />,
    },
    {
      href: h("/"),
      label: en ? "Website" : "Página web",
      sub: en ? "Everything about VINK" : "Conoce todo VINK",
      icon: <GlobeIcon />,
    },
  ];

  const gris = getAsset("social.interview.gris");
  const featured = visibleProjects.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="relative flex-1 overflow-hidden bg-ink text-cream">
      {/* Brillo vino arriba, como en la imagen para compartir */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(60%_70%_at_50%_0%,rgba(90,37,51,0.55),transparent)]"
      />

      <div className="relative mx-auto w-full max-w-md px-5 pb-10 pt-5">
        <div className="flex justify-end">
          <LangSwitch />
        </div>

        <header className="mt-2 flex flex-col items-center text-center">
          <div className="relative size-24 overflow-hidden rounded-full ring-2 ring-cream/15">
            <MediaSlot id="founders.together" fill quiet focus="50% 38%" sizes="96px" priority />
          </div>
          <h1 className="mt-6">
            <Logo className="h-9" title="VINK Creative Studio" />
          </h1>
          <p className="label mt-3 text-cream/60">Creative Studio · Los Cabos · Guadalajara</p>
          <p className="display mt-5 max-w-xs text-2xl leading-tight">{site.concept[lang]}</p>
        </header>

        <div className="mt-8">
          <LinkList items={items} theme="vink" label={en ? "VINK links" : "Links de VINK"} />
        </div>

        {/* Lo más reciente: el reel de entrevista */}
        <section className="mt-10" aria-labelledby="links-new">
          <h2 id="links-new" className="label text-cream/55">
            {en ? "Latest" : "Lo más reciente"}
          </h2>
          <Link
            href={h("/#social-content")}
            className="group mt-4 flex items-center gap-4 rounded-2xl bg-burgundy p-3 pr-4 transition-transform duration-300 ease-vink active:scale-[0.98] motion-reduce:transition-none"
          >
            <div className="relative aspect-[9/16] w-20 shrink-0 overflow-hidden rounded-xl bg-burgundy-deep">
              {gris.poster && (
                <Image src={gris.poster} alt="" fill sizes="80px" className="object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/70">
                {en ? "Interview reel" : "Reel de entrevista"}
              </p>
              <p className="display mt-1 text-xl leading-tight">
                {en ? "6 questions for Dr. Gris" : "6 preguntas a la Dra. Gris"}
              </p>
              <p className="mt-1 text-xs text-cream/70">
                {en ? "Interview, animated captions and B-roll." : "Entrevista, subtítulos animados y tomas de apoyo."}
              </p>
            </div>
          </Link>
        </section>

        {/* Proyectos destacados */}
        {featured.length > 0 && (
          <section className="mt-10" aria-labelledby="links-work">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="links-work" className="label text-cream/55">
                {en ? "Projects" : "Proyectos"}
              </h2>
              <Link href={h("/work")} className="text-xs text-cream/70 underline-offset-4 hover:underline">
                {en ? "See all" : "Ver todos"}
              </Link>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {featured.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={h(`/work/${p.slug}`)}
                    className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-burgundy transition-transform duration-300 ease-vink active:scale-[0.98] motion-reduce:transition-none"
                  >
                    <MediaSlot id={p.cover} fill quiet sizes="(min-width: 448px) 200px, 45vw" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    {p.isConcept && (
                      <span className="absolute left-2 top-2 rounded-full bg-cream/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-burgundy">
                        {en ? "Concept" : "Conceptual"}
                      </span>
                    )}
                    <span className="display absolute inset-x-3 bottom-3 text-lg leading-none text-cream">{p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <footer className="mt-12 text-center">
          <p className="display text-lg uppercase">
            Think with <span className="text-cream/50">Vink.</span>
          </p>
          <p className="mt-2 text-[11px] text-cream/45">© 2026 VINK Creative Studio</p>
        </footer>
      </div>
    </div>
  );
}
