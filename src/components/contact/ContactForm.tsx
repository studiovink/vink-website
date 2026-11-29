"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendContact } from "@/app/actions/contact";
import { PillButton } from "@/components/ui/Button";
import { SERVICE_EVENT } from "./QuoteLink";
import { useT } from "@/components/i18n/LangProvider";
import { cn } from "@/lib/cn";
import { staticPreview } from "@/lib/static-preview";
import { serviceOptions, type ContactField, type ContactState } from "@/lib/contact-schema";

const initial: ContactState = { status: "idle" };

export function ContactForm({
  defaultService = "",
  brand = "vink",
}: {
  defaultService?: string;
  /** Color de acento del formulario: vino (VINK) o verde (NUMA). */
  brand?: "vink" | "numa";
}) {
  // Formulario de líneas finas sobre fondo oscuro; el acento marca errores y detalles.
  const { lang, t, h } = useT();
  const accent = brand === "numa" ? "[--accent:#b9c7a5]" : "[--accent:var(--color-rose)]";
  const [state, action, pending] = useActionState(sendContact, initial);
  const startedAt = useRef(0);
  const [previewNote, setPreviewNote] = useState(false);
  const serviceRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    // Preselecciona el servicio si se llega desde un CTA (?service=branding)
    const select = (s: string | null) => {
      if (s && serviceRef.current && serviceOptions.some((o) => o.value === s)) {
        serviceRef.current.value = s;
      }
    };
    select(new URLSearchParams(window.location.search).get("service"));
    const onSelect = (e: Event) => select((e as CustomEvent<string>).detail);
    window.addEventListener(SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SERVICE_EVENT, onSelect);
  }, []);

  // El <select> no recupera su valor tras el reinicio del formulario: lo restauramos.
  useEffect(() => {
    if (state.status === "error" && state.values?.service && serviceRef.current) {
      serviceRef.current.value = state.values.service;
    }
  }, [state]);

  // Se adjunta al enviar: un reinicio del formulario no puede borrarlo.
  const submit = (formData: FormData) => {
    // En la vista previa no hay servidor: se avisa en lugar de enviar.
    if (staticPreview()) return setPreviewNote(true);
    formData.set("started_at", String(startedAt.current));
    formData.set("lang", lang);
    action(formData);
  };

  if (state.status === "success") {
    return (
      <div role="status" className={cn("border-t border-cream/20 pt-8 text-cream", accent)}>
        <p className="display text-5xl">{t({ es: "¡Gracias!", en: "Thank you!" })}</p>
        <p className="mt-4 text-lg text-cream/80">
          {t({
            es: "Recibimos tu mensaje. Revisaremos tu idea y nos pondremos en contacto contigo muy pronto.",
            en: "We got your message. We'll review your idea and get in touch with you very soon.",
          })}
        </p>
        <p className="display mt-8 text-2xl text-(--accent)">{brand === "numa" ? "NUMA Real Estate" : "Think with Vink."}</p>
      </div>
    );
  }

  const err = (f: ContactField) =>
    state.status === "error" ? state.fieldErrors?.[f] : undefined;
  const val = (f: ContactField) => (state.status === "error" ? state.values?.[f] : undefined);

  return (
    <form action={submit} noValidate className={cn("text-cream", accent)}>
      <p className="display text-3xl md:text-4xl">Tell us about your project.</p>
      <p className="mt-2 text-sm text-cream/60">{t({ es: "Nos encantaría conocer tu idea.", en: "We'd love to hear your idea." })}</p>

      <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-2">
        <Field label={t({ es: "¿Cómo te llamas?", en: "What's your name?" })} name="name" defaultValue={val("name")} error={err("name")} autoComplete="name" required />
        <Field label={t({ es: "¿Cuál es tu marca o negocio?", en: "What's your brand or business?" })} name="brand" defaultValue={val("brand")} error={err("brand")} autoComplete="organization" />
        <Field
          label={t({ es: "¿Cuál es tu correo electrónico?", en: "What's your email?" })}
          name="email"
          type="email"
          defaultValue={val("email")}
          error={err("email")}
          autoComplete="email"
          required
          className="md:col-span-2"
        />
        <div className="md:col-span-2">
          <label htmlFor="service" className={labelClass}>
            {t({ es: "¿Qué servicio te interesa?", en: "Which service are you interested in?" })} <span aria-hidden className="text-(--accent)">*</span>
          </label>
          <select
            id="service"
            name="service"
            required
            ref={serviceRef}
            defaultValue={val("service") ?? defaultService}
            aria-invalid={Boolean(err("service"))}
            aria-describedby={err("service") ? "service-error" : undefined}
            className={inputClass(Boolean(err("service")))}
          >
            <option value="" disabled>
              {t({ es: "Selecciona una opción", en: "Select an option" })}
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {t(o.label)}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={err("service")} />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="message" className={labelClass}>
            {t({ es: "Cuéntanos sobre tu proyecto", en: "Tell us about your project" })} <span aria-hidden className="text-(--accent)">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={val("message")}
            aria-invalid={Boolean(err("message"))}
            aria-describedby={err("message") ? "message-error" : undefined}
            placeholder={t({
              es: "Qué tienes en mente, qué te gustaría crear o qué buscas mejorar…",
              en: "What you have in mind, what you'd like to create or what you want to improve…",
            })}
            className={cn(inputClass(Boolean(err("message"))), "resize-y py-2")}
          />
          <FieldError id="message-error" message={err("message")} />
        </div>
      </div>

      {/* Antispam */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No llenar
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-6">
        <label className="flex items-start gap-3 text-sm text-cream/75">
          <input
            type="checkbox"
            name="privacy"
            required
            defaultChecked={val("privacy") === "on"}
            aria-invalid={Boolean(err("privacy"))}
            aria-describedby={err("privacy") ? "privacy-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-(--accent)"
          />
          <span>
            {t({ es: "He leído el", en: "I have read the" })}{" "}
            <Link href={h("/aviso-de-privacidad")} className="font-semibold text-cream underline underline-offset-2">
              {t({ es: "Aviso de Privacidad", en: "Privacy Notice" })}
            </Link>{" "}
            {t({
              es: "y conozco cómo se utilizarán mis datos para atender mi solicitud.",
              en: "and understand how my data will be used to handle my request.",
            })}
          </span>
        </label>
        <FieldError id="privacy-error" message={err("privacy")} />
      </div>

      {previewNote && (
        <p role="status" className="mt-6 border-l-2 border-(--accent) pl-4 text-sm text-cream/85">
          {t({
            es: "Esta es una vista previa: el formulario se activa al publicar la web. Mientras, escríbenos a studiovink27@gmail.com o por WhatsApp.",
            en: "This is a preview: the form goes live when the site is published. Meanwhile, write to studiovink27@gmail.com or on WhatsApp.",
          })}
        </p>
      )}

      {state.status === "error" && (
        <p role="alert" className="mt-6 border-l-2 border-(--accent) pl-4 text-sm text-(--accent)">
          {state.message}
        </p>
      )}

      <PillButton type="submit" variant="light" wide disabled={pending} className="mt-10">
        {pending ? t({ es: "Enviando…", en: "Sending…" }) : t({ es: "Enviar solicitud", en: "Send request" })}
      </PillButton>
    </form>
  );
}

const labelClass = "text-[11px] font-medium uppercase tracking-[0.06em] text-cream/60";

function inputClass(invalid: boolean) {
  return cn(
    "mt-2 block min-h-11 w-full rounded-none border-0 border-b bg-transparent px-0 text-base text-cream outline-none transition-colors placeholder:text-cream/30 focus:border-cream [&>option]:text-charcoal",
    invalid ? "border-(--accent)" : "border-cream/25",
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
  required,
  autoComplete,
  defaultValue,
  className,
}: {
  defaultValue?: string;
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className={labelClass}>
        {label} {required && <span aria-hidden className="text-(--accent)">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className={inputClass(Boolean(error))}
      />
      <FieldError id={`${name}-error`} message={error} />
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-(--accent)">
      {message}
    </p>
  );
}
