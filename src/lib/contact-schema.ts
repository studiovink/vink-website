import { z } from "zod";
import type { L, Lang } from "./i18n";

export const serviceOptions: readonly { value: string; label: L }[] = [
  { value: "creative-studio", label: { es: "VINK Creative Studio — Producción visual e IA", en: "VINK Creative Studio — Visual production & AI" } },
  { value: "branding", label: { es: "VINK Branding — Identidad de marca", en: "VINK Branding — Brand identity" } },
  { value: "web-studio", label: { es: "VINK Web Studio — Diseño y desarrollo web", en: "VINK Web Studio — Web design & development" } },
  { value: "social-content", label: { es: "VINK Social & Content — Redes sociales mensual", en: "VINK Social & Content — Monthly social media" } },
  { value: "numa-real-estate", label: { es: "NUMA Real Estate — Marketing para propiedades, hoteles y yates", en: "NUMA Real Estate — Marketing for properties, hotels & yachts" } },
  { value: "unsure", label: { es: "No estoy seguro todavía", en: "I'm not sure yet" } },
];

const msg = {
  name: { es: "Cuéntanos tu nombre.", en: "Tell us your name." },
  email: { es: "Escribe un correo válido.", en: "Enter a valid email." },
  service: { es: "Elige una opción.", en: "Choose an option." },
  message: { es: "Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres).", en: "Tell us a bit more about your project (at least 10 characters)." },
  privacy: { es: "Necesitamos que aceptes el Aviso de Privacidad.", en: "Please accept the Privacy Notice." },
};

export const contactSchema = (lang: Lang) =>
  z.object({
    name: z.string().trim().min(2, { error: msg.name[lang] }).max(120),
    brand: z.string().trim().max(160).optional().default(""),
    email: z.email({ error: msg.email[lang] }).max(200),
    service: z.enum(serviceOptions.map((s) => s.value) as [string, ...string[]], { error: msg.service[lang] }),
    message: z.string().trim().min(10, { error: msg.message[lang] }).max(4000),
    privacy: z.literal("on", { error: msg.privacy[lang] }),
  });

export type ContactField = keyof z.infer<ReturnType<typeof contactSchema>>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
      /** Valores enviados, para no perder lo escrito (React reinicia el formulario). */
      values?: Partial<Record<ContactField, string>>;
    };
