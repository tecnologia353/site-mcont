type Props = {
  variante?: "cor" | "branco";
  className?: string;
};

/** Símbolo da MCONT (M + barras + seta) com o nome ao lado. */
export function Logo({ variante = "cor", className = "" }: Props) {
  const branco = variante === "branco";
  const solido = branco ? "#ffffff" : "#003064";
  const destaque = branco ? "#ffffff" : "#0080c8";
  return (
    <span className={`inline-flex items-center gap-2.5 ${branco ? "text-white" : "text-marinho"} ${className}`}>
      <svg width="34" height="28" viewBox="0 0 120 100" aria-hidden="true">
        <polygon points="8,92 8,18 28,18 54,52 54,78 28,46 28,92" fill={solido} />
        <rect x="58" y="60" width="8" height="32" fill={destaque} />
        <rect x="69" y="48" width="8" height="44" fill={destaque} />
        <rect x="80" y="30" width="16" height="62" fill={solido} />
        <polyline points="10,72 46,42 64,56 100,18" fill="none" stroke={destaque} strokeWidth="6" strokeLinejoin="round" />
        <polygon points="86,14 106,10 102,30" fill={destaque} />
      </svg>
      <span className="whitespace-nowrap font-marca leading-none">
        <span className="block text-[19px] font-black tracking-[-0.2px]">MCONT</span>
        <span className="block text-[6.5px] font-bold tracking-[0.22em]">ASSESSORIA CONTÁBIL</span>
      </span>
    </span>
  );
}
