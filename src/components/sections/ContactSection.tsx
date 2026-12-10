import { ContactForm } from "@/components/contact/ContactForm";
import { MaskLines, Reveal } from "@/components/motion/Reveal";
import { homeContent } from "@/content/home";
import { getLang } from "@/lib/lang";
import { site, whatsappUrl } from "@/content/site";

export async function ContactSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const { contact } = homeContent(await getLang());

  return (
    <section id="contact" className="bg-burgundy pb-24 pt-32 text-cream md:pb-32 md:pt-40">
      <div className="container-vink">
        <p className="label text-cream/70">{contact.label}</p>
        <Heading className="display mt-4 text-giant">
          <MaskLines lines={[contact.title[0], <span key="r" className="text-cream/45">{contact.title[1]}</span>]} />
        </Heading>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-lg leading-relaxed text-cream/85">{contact.intro}</p>
            </Reveal>

            <Reveal className="mt-10" delay={0.1}>
              <p className="text-sm text-cream/70">{contact.direct}</p>
              <div className="mt-4 flex flex-col gap-2">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="display text-2xl underline decoration-cream/40 decoration-1 underline-offset-4 hover:decoration-2 md:text-3xl"
                >
                  {site.contact.email}
                </a>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {site.contact.whatsapp.map((w) => (
                  <li key={w.number}>
                    <a
                      href={whatsappUrl(w.number, contact.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-cream/20 px-4 py-3 transition-colors hover:border-cream/60 hover:bg-white/5"
                    >
                      <span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-cream/70">WhatsApp</span>
                        <span className="mt-0.5 block text-sm text-cream/85">{w.display}</span>
                      </span>
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {[
                  { label: "Instagram", href: site.contact.instagram, handle: site.contact.instagramHandle },
                  { label: "TikTok", href: site.contact.tiktok, handle: site.contact.tiktokHandle },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream/80 underline decoration-cream/40 underline-offset-4 hover:text-cream"
                  >
                    {s.label} {s.handle}
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-14" delay={0.15}>
              <p className="label text-cream/70">{contact.next}</p>
              <ol className="mt-5 border-t border-cream/15">
                {contact.steps.map((s) => (
                  <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-cream/15 py-4">
                    <span className="text-xs text-cream/60">({s.n})</span>
                    <div>
                      <p className="display text-xl">{s.title}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
