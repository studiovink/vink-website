import { CustomCursor } from "@/components/fx/CustomCursor";
import { ScrollProgress } from "@/components/fx/ScrollProgress";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { NumaTab } from "@/components/layout/NumaTab";

/** Sitio de VINK: versión negra con su header, footer y la pestaña hacia NUMA. */
export default function VinkLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <>
      <ScrollProgress className="bg-cream/60" />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <NumaTab />
      <CustomCursor />
    </>
  );
}
