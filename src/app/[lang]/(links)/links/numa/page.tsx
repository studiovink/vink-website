import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { NumaLogo } from "@/components/brand/NumaLogo";
import { LangSwitch } from "@/components/i18n/LangSwitch";
import { GlobeIcon, HomeIcon, MailIcon, PinIcon, PlayIcon, SparkIcon, WhatsAppIcon } from "@/components/links/icons";
import { LinkList, type LinkItem } from "@/components/links/LinkList";
import { MediaSlot } from "@/components/media/MediaSlot";
import { getAsset } from "@/content/assets";
import { numaContent } from "@/content/numa";
import { site, whatsappUrl } from "@/content/site";
import { href } from "@/lib/i18n";
import { getLang } from "@/lib/lang";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: { absolute: "NUMA Real Estate · Links" },
    description:
      lang === "en"
        ? "NUMA Real Estate: WhatsApp, services, property tours and ads in Los Cabos and Guadalajara."
        : "NUMA Real Estate: WhatsApp, servicios, recorridos y anuncios de propiedades en Los Cabos y Guadalajara.",
    robots: { index: false, follow: true },
  };
}

/** Links de NUMA para la bio de Instagram: /links/numa (ES) y /en/links/numa (EN). */
export default async function NumaLinksPage() {
  const lang = await getLang();
  const en = lang === "en";
  const numa = numaContent(lang);
  const h = (p: string) => href(lang, p);
  const page = (anchor = "") => h(`${numa.href}${anchor}`);

  const items: LinkItem[] = [
    ...site.contact.whatsapp.map((w) => ({
      href: whatsappUrl(
        w.number,
        en
          ? `Hi ${w.name}, I want to promote a property with NUMA Real Estate.`
          : `Hola ${w.name}, quiero promocionar una propiedad con NUMA Real Estate.`,
      ),
      label: `WhatsApp · ${w.name}`,
      sub: `${en ? "Promote your property" : "Promociona tu propiedad"} · ${w.display.replaceAll(" ", "\u00A0")}`,
      icon: <WhatsAppIcon />,
      primary: true,
    })),
    {
      href: page(),
      label: en ? "Discover NUMA Real Estate" : "Conoce NUMA Real Estate",
      sub: en ? "Marketing for properties, hotels and yachts" : "Marketing para propiedades, hoteles y yates",
      icon: <HomeIcon />,
    },
    {
      href: page("#services"),
      label: en ? "Services" : "Servicios",
      sub: en ? "Photo, video, drone, 3D renders, ads and websites" : "Foto, video, dron, renders 3D, anuncios y web",
      icon: <SparkIcon />,
    },
    {
      href: page("#films"),
      label: en ? "Tours & ads" : "Recorridos y anuncios",
      sub: en ? "Videos ready for reels and campaigns" : "Videos listos para reels y campañas",
      icon: <PlayIcon />,
    },
    {
      href: page("#markets"),
      label: "Los Cabos · Guadalajara",
      sub: en ? "Where we work" : "Dónde trabajamos",
      icon: <PinIcon />,
    },
    {
      href: `mailto:${site.contact.email}`,
      label: en ? "Email" : "Correo",
      sub: site.contact.email,
      icon: <MailIcon />,
    },
    {
      href: h("/"),
      label: "By VINK Creative Studio",
      sub: en ? "The creative studio behind NUMA" : "El estudio creativo detrás de NUMA",
      icon: <GlobeIcon />,
    },
  ];

  const films = numa.films.items.map((f) => ({ ...f, asset: getAsset(f.media) }));

  return (
    <div className="flex-1 bg-white text-charcoal">
      <div className="mx-auto w-full max-w-md px-5 pb-10 pt-5">
        <div className="flex justify-end">
          <LangSwitch tone="light" />
        </div>

        <header className="mt-3">
          <div className="relative aspect-[16/11] overflow-hidden rounded-3xl bg-charcoal">
            <MediaSlot id="numa.hero.still" fill quiet sizes="(min-width: 448px) 408px, 92vw" priority />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
            <div className="absolute inset-x-5 bottom-5 text-white">
              <h1>
                <NumaLogo variant="white" className="h-9" />
              </h1>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
                Real Estate · Los Cabos · Guadalajara
              </p>
            </div>
          </div>
          <p className="display mt-6 text-center text-2xl leading-tight">{numa.promise}</p>
        </header>

        <div className="mt-8">
          <LinkList items={items} theme="numa" label={en ? "NUMA links" : "Links de NUMA"} />
        </div>

        {/* Recorridos y anuncios: solo pósters (ligero); al tocar lleva a la sección de videos */}
        <section className="mt-10" aria-labelledby="links-films">
          <div className="flex items-baseline justify-between gap-4">
            <h2 id="links-films" className="label text-charcoal/55">
              {numa.films.label}
            </h2>
            <Link href={page("#films")} className="text-xs text-charcoal/70 underline-offset-4 hover:underline">
              {en ? "Watch" : "Ver videos"}
            </Link>
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-2.5">
            {films.map((f) => (
              <li key={f.key}>
                <Link
                  href={page("#films")}
                  aria-label={f.title}
                  className="group relative block aspect-[9/16] overflow-hidden rounded-xl bg-charcoal transition-transform duration-300 ease-vink active:scale-[0.97] motion-reduce:transition-none"
                >
                  {f.asset.poster && (
                    <Image src={f.asset.poster} alt="" fill sizes="(min-width: 448px) 136px, 30vw" className="object-cover" />
                  )}
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <span aria-hidden className="absolute bottom-2 left-2 flex size-7 items-center justify-center rounded-full bg-white/90 text-charcoal">
                    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
                      <path d="M8 5.5v13l10.5-6.5Z" />
                    </svg>
                  </span>
                  {f.asset.isConcept && (
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-black/45 px-1.5 py-0.5 text-[8px] font-medium uppercase tracking-[0.08em] text-white/90 backdrop-blur">
                      Concept
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.18em] text-charcoal/55">{numa.endorsement}</p>
          <p className="mt-2 text-[11px] text-charcoal/45">© 2026 NUMA Real Estate</p>
        </footer>
      </div>
    </div>
  );
}
