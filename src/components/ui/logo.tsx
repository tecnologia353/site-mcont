import { horizontal, marca } from "./marca-paths";

type Props = {
  variante?: "cor" | "branco";
  className?: string;
};

/**
 * Logo oficial da MCONT (símbolo + nome), vetorizada da arte original.
 * Arquivos para download e uso externo ficam em public/marca/.
 */
export function Logo({ variante = "cor", className = "h-[34px]" }: Props) {
  const branco = variante === "branco";
  const solido = branco ? "#ffffff" : "#003064";
  const destaque = branco ? "#ffffff" : "#0080c8";
  return (
    <svg
      viewBox={horizontal.viewBox}
      role="img"
      aria-label="MCONT Assessoria Contábil"
      className={`block w-auto ${className}`}
      style={{ aspectRatio: horizontal.proporcao }}
    >
      <g transform={horizontal.simbolo}>
        <path fill={solido} d={marca.simbolo} />
        <path fill={destaque} d={marca.barras} />
      </g>
      <g transform={horizontal.nome}>
        <path fill={solido} fillRule="evenodd" d={marca.nome} />
        <path fill={solido} d={marca.sub} />
      </g>
    </svg>
  );
}
