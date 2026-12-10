/**
 * Páginas de links para la bio de Instagram (VINK y NUMA): sin header ni
 * footer, solo los botones. Cada página pone su propio fondo.
 */
export default function LinksLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <main id="main" className="flex flex-1 flex-col">
      {children}
    </main>
  );
}
