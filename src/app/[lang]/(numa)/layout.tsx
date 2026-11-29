import type { Viewport } from "next";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { NumaFooter } from "@/components/numa/NumaFooter";
import { NumaHeader } from "@/components/numa/NumaHeader";

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
};

/** Landing de NUMA Real Estate: versión blanca con su propio header y footer. */
export default function NumaLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-white text-charcoal">
      <ScrollProgress className="bg-numa" />
      <NumaHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <NumaFooter />
      <CustomCursor />
    </div>
  );
}
