/** Cabeçalho padrão de seção: rótulo de editoria + título leve em sans com trecho em destaque pela cor. */
export function CabecalhoSecao({
  rotulo,
  titulo,
  destaque,
  id,
  apoio,
  escuro,
  acao,
}: {
  rotulo: string;
  titulo: string;
  destaque?: string;
  id: string;
  apoio?: string;
  escuro?: boolean;
  acao?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div className="flex max-w-[640px] flex-col gap-3.5">
        <span className={`rotulo ${escuro ? "text-texto-claro" : ""}`}>{rotulo}</span>
        <h2 id={id} className={`font-titulo text-[clamp(32px,4.6vw,52px)] font-normal leading-[1.08] tracking-[-0.035em] ${escuro ? "text-white" : "text-marinho"}`}>
          {titulo} {destaque && <span className={escuro ? "text-azul-claro" : "text-azul"}>{destaque}</span>}
        </h2>
      </div>
      {apoio && <p className={`max-w-[46ch] ${escuro ? "text-texto-claro" : "text-grafite"}`}>{apoio}</p>}
      {acao}
    </div>
  );
}
