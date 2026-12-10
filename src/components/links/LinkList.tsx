import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDot } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export type LinkItem = {
  href: string;
  label: string;
  sub?: string;
  icon?: ReactNode;
  /** Botón destacado (WhatsApp). */
  primary?: boolean;
};

type Theme = "vink" | "numa";

const styles: Record<
  Theme,
  { primary: string; secondary: string; sub: string; subPrimary: string; icon: string; iconPrimary: string }
> = {
  vink: {
    primary: "bg-cream text-charcoal",
    secondary: "bg-ink-3 text-cream ring-1 ring-white/10 [@media(hover:hover)]:hover:ring-white/30",
    sub: "text-cream/55",
    subPrimary: "text-charcoal/60",
    icon: "bg-white/[0.06] text-cream",
    iconPrimary: "bg-charcoal text-cream",
  },
  numa: {
    primary: "bg-numa-deep text-numa-light",
    secondary: "bg-white text-charcoal ring-1 ring-charcoal/10 [@media(hover:hover)]:hover:ring-charcoal/30",
    sub: "text-charcoal/55",
    subPrimary: "text-numa-light/70",
    icon: "bg-numa-soft text-numa-deep",
    iconPrimary: "bg-numa-light/10 text-numa-light",
  },
};

/** Lista de botones grandes, pensada para la bio de Instagram (se usa con el pulgar). */
export function LinkList({ items, theme, label }: { items: LinkItem[]; theme: Theme; label: string }) {
  const s = styles[theme];

  return (
    <nav aria-label={label}>
      <ul className="space-y-3">
        {items.map((item) => {
          const external = /^https?:/.test(item.href);
          const className = cn(
            "group flex min-h-16 items-center gap-4 rounded-2xl px-4 py-3 transition-[transform,box-shadow] duration-300 ease-vink active:scale-[0.98] motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5",
            item.primary ? s.primary : s.secondary,
          );
          const body = (
            <>
              {item.icon && (
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-full",
                    item.primary ? s.iconPrimary : s.icon,
                  )}
                >
                  {item.icon}
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-tight">{item.label}</span>
                {item.sub && (
                  <span className={cn("mt-1 block text-xs leading-snug", item.primary ? s.subPrimary : s.sub)}>
                    {item.sub}
                  </span>
                )}
              </span>
              <ArrowDot />
            </>
          );

          return (
            <li key={`${item.href}-${item.label}`}>
              {external || item.href.startsWith("mailto:") ? (
                <a
                  href={item.href}
                  className={className}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {body}
                </a>
              ) : (
                <Link href={item.href} className={className}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
