import Link from "next/link";

type Variante = "primario" | "ouro" | "secundario" | "vidro";

const estilos: Record<Variante, string> = {
  primario: "bg-marinho text-white hover:bg-noite",
  ouro: "bg-dourado text-noite hover:bg-dourado-claro",
  secundario: "bg-nevoa text-noite hover:bg-[#dbe3ec]",
  vidro: "bg-white/[0.08] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.22)] hover:bg-white/[0.14]",
};

/** Botão em pílula do design system (altura mínima de 44 px). */
export function Botao({
  href,
  variante = "primario",
  className = "",
  children,
  externo = href.startsWith("http"),
}: {
  href: string;
  variante?: Variante;
  className?: string;
  children: React.ReactNode;
  externo?: boolean;
}) {
  const cls = `inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full px-6 text-[15px] font-bold transition-colors duration-300 ${estilos[variante]} ${className}`;
  if (externo) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
