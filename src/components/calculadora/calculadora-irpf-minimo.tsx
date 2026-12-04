"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import { IRPFM, calcularIrpfm } from "@/lib/irpf-minimo";
import { BotaoImprimir, CampoNumero, CampoReais, Cartao, ComoCalculado, Destaque, Linha, Nota, Quadro } from "./campos";

type LinhaEmpresa = { id: number; dividendos: string; meses: number; carga: number };

const pct = (v: number) => `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;

export function CalculadoraIrpfMinimo() {
  const [tributaveis, setTributaveis] = useState("");
  const [irDeclaracao, setIrDeclaracao] = useState("");
  const [outros, setOutros] = useState("");
  const [irExclusivo, setIrExclusivo] = useState("");
  const [empresas, setEmpresas] = useState<LinhaEmpresa[]>([{ id: 1, dividendos: "", meses: 12, carga: 0 }]);

  const r = useMemo(
    () =>
      calcularIrpfm({
        tributaveis: lerValor(tributaveis),
        irDeclaracao: lerValor(irDeclaracao),
        outros: lerValor(outros),
        irExclusivo: lerValor(irExclusivo),
        empresas: empresas.map((x, i) => ({ nome: `Empresa ${i + 1}`, dividendos: lerValor(x.dividendos), meses: x.meses, cargaEmpresa: x.carga / 100 })),
      }),
    [tributaveis, irDeclaracao, outros, irExclusivo, empresas],
  );

  const pronto = r.renda > 0;

  const mudar = (id: number, campo: Partial<LinhaEmpresa>) =>
    setEmpresas((lista) => lista.map((x) => (x.id === id ? { ...x, ...campo } : x)));
  const adicionar = () =>
    setEmpresas((lista) => [...lista, { id: Math.max(...lista.map((x) => x.id)) + 1, dividendos: "", meses: 12, carga: 0 }]);
  const remover = (id: number) => setEmpresas((lista) => lista.filter((x) => x.id !== id));

  const apoio = !pronto
    ? "Informe a renda do ano"
    : !r.atingido
      ? `Renda de ${formatarReais(r.renda)}: abaixo de R$ 600 mil, sem IRPF mínimo`
      : r.saldo > 0
        ? `A pagar na declaração de 2027 · alíquota mínima de ${pct(r.aliquota)}`
        : r.saldo < 0
          ? `A retenção de 10% passou do devido: ${formatarReais(-r.saldo)} voltam na declaração`
          : `Alíquota mínima de ${pct(r.aliquota)} já coberta pelo IR pago`;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Renda do ano de 2026">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-3">
            <span className="text-[13.5px] font-bold text-noite">Lucros e dividendos recebidos</span>
            <span className="-mt-2 text-[12.5px] text-grafite">
              Só os de resultados de 2026 em diante. Lucros de até 2025, aprovados até 31/12/2025, ficam de fora.
            </span>
            {empresas.map((x, i) => (
              <div key={x.id} className="flex flex-col gap-3 rounded-item bg-fundo p-3.5 shadow-[inset_0_0_0_1px_var(--color-borda)]">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[12.5px] font-bold uppercase tracking-wide text-grafite">Empresa {i + 1}</span>
                  {empresas.length > 1 && (
                    <button type="button" onClick={() => remover(x.id)} className="text-[12.5px] font-bold text-[#b4232a] hover:underline">
                      Remover
                    </button>
                  )}
                </div>
                <CampoReais rotulo="Dividendos recebidos no ano" valor={x.dividendos} onChange={(v) => mudar(x.id, { dividendos: v })} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <CampoNumero
                    rotulo="Pagos em quantos meses"
                    ajuda="Em partes iguais. Define a retenção de 10%."
                    valor={x.meses}
                    onChange={(v) => mudar(x.id, { meses: Math.floor(v) })}
                    min={1}
                    max={12}
                    sufixo="meses"
                  />
                  <CampoNumero
                    rotulo="Carga de IRPJ e CSLL da empresa"
                    ajuda="IRPJ + CSLL ÷ lucro contábil. Usada no redutor. Peça ao contador."
                    valor={x.carga}
                    onChange={(v) => mudar(x.id, { carga: Math.min(45, Math.max(0, v)) })}
                    max={45}
                    passo={0.5}
                    sufixo="%"
                  />
                </div>
              </div>
            ))}
            {empresas.length < 5 && (
              <button
                type="button"
                onClick={adicionar}
                className="h-11 rounded-item border-2 border-dashed border-borda text-[13.5px] font-bold text-marinho transition-colors hover:border-azul"
              >
                + Adicionar empresa
              </button>
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <CampoReais
              rotulo="Rendimentos tributáveis"
              ajuda="Salários, pró-labore, aluguéis e outros da declaração."
              valor={tributaveis}
              onChange={setTributaveis}
            />
            <CampoReais
              rotulo="IR devido na declaração"
              ajuda="Imposto do ajuste anual. Sem ele, use o IR retido no ano."
              valor={irDeclaracao}
              onChange={setIrDeclaracao}
            />
            <CampoReais
              rotulo="Outros rendimentos isentos ou exclusivos"
              ajuda="CDB, Tesouro, JCP, 13º etc. Sem poupança, LCI, LCA, CRI, CRA, FII e ganho de capital."
              valor={outros}
              onChange={setOutros}
            />
            <CampoReais rotulo="IR retido sobre esses rendimentos" ajuda="IR exclusivo na fonte, do informe de rendimentos." valor={irExclusivo} onChange={setIrExclusivo} />
          </div>
        </div>
      </Cartao>

      <Cartao titulo="IRPF mínimo" acao={<BotaoImprimir />}>
        <Destaque rotulo={r.saldo < 0 ? "Valor a restituir" : "IRPF mínimo a pagar"} valor={pronto ? Math.abs(r.saldo) : 0} apoio={apoio} />

        {pronto && (
          <>
            {/* régua da alíquota: 0% em R$ 600 mil, 10% em R$ 1,2 milhão */}
            <div className="mt-4 rounded-item bg-fundo px-4 py-3">
              <div className="flex items-baseline justify-between gap-3">
                <span className="rotulo">Alíquota mínima</span>
                <strong className="font-marca text-[22px] font-extrabold tabular-nums text-noite">{pct(r.aliquota)}</strong>
              </div>
              <div className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-borda" aria-hidden="true">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-azul"
                  style={{ width: `${Math.min(100, (r.renda / (IRPFM.teto * 1.25)) * 100)}%` }}
                />
                <div className="absolute inset-y-0 w-0.5 bg-noite" style={{ left: `${(IRPFM.inicio / (IRPFM.teto * 1.25)) * 100}%` }} />
                <div className="absolute inset-y-0 w-0.5 bg-noite" style={{ left: `${(IRPFM.teto / (IRPFM.teto * 1.25)) * 100}%` }} />
              </div>
              <div className="relative mt-1.5 h-4 text-[11.5px] font-semibold text-grafite">
                <span className="absolute -translate-x-1/2" style={{ left: `${(IRPFM.inicio / (IRPFM.teto * 1.25)) * 100}%` }}>
                  R$ 600 mil · 0%
                </span>
                <span className="absolute -translate-x-1/2" style={{ left: `${(IRPFM.teto / (IRPFM.teto * 1.25)) * 100}%` }}>
                  R$ 1,2 mi · 10%
                </span>
              </div>
            </div>

            <dl className="mt-3">
              <Linha rotulo="Renda total do ano" detalhe="Tributáveis, isentos, exclusivos e dividendos" valor={r.renda} />
              {r.atingido && (
                <>
                  <Linha rotulo="IRPF mínimo bruto" detalhe={`${pct(r.aliquota)} sobre a renda total`} valor={r.bruto} />
                  <Linha rotulo="(−) IR da declaração" valor={lerValor(irDeclaracao)} tipo="desconto" />
                  {lerValor(irExclusivo) > 0 && <Linha rotulo="(−) IR exclusivo na fonte" valor={lerValor(irExclusivo)} tipo="desconto" />}
                  {r.redutor > 0 && <Linha rotulo="(−) Redutor" detalhe="Carga da empresa + sócio acima de 34%" valor={r.redutor} tipo="desconto" />}
                  <Linha rotulo="IRPF mínimo devido" valor={r.devido} />
                </>
              )}
              {r.retido > 0 && <Linha rotulo="(−) Retido nos dividendos" detalhe="10% antecipados pelas empresas" valor={r.retido} tipo="desconto" />}
            </dl>

            {r.empresas.length > 0 && (
              <Quadro titulo="Por empresa">
                {r.empresas.map((x) => (
                  <Linha
                    key={x.nome}
                    rotulo={x.nome}
                    detalhe={`${formatarReais(x.porMes)} por mês · ${x.retido > 0 ? "retenção de 10%" : "sem retenção"} · carga ${pct(x.cargaEmpresa)} + ${pct(r.aliquotaSocio)} = ${pct(x.cargaTotal)}${x.redutor > 0 ? ` · redutor ${formatarReais(x.redutor)}` : ""}`}
                    valor={x.dividendos}
                  />
                ))}
              </Quadro>
            )}

            {r.atingido && r.empresas.some((x) => x.cargaEmpresa === 0) && (
              <Nota>
                Sem a carga de IRPJ e CSLL da empresa, o redutor não é calculado e o resultado pode ficar maior do que o real. No Lucro Real,
                ela costuma ficar perto de 34%, o que zera boa parte do IRPF mínimo.
              </Nota>
            )}
            {r.empresas.some((x) => x.retido > 0) && (
              <Nota tom="alerta">
                <b className="text-noite">Retenção de 10%:</b> quando uma empresa paga mais de R$ 50 mil no mês a um sócio, retém 10% do valor
                total, não só do que passa. Espalhar a distribuição pelos meses evita a retenção, mas não o IRPF mínimo da declaração.
              </Nota>
            )}

            <ComoCalculado>
              <p>
                <b className="text-noite">Quem paga:</b> pessoas com renda acima de R$ 600 mil no ano, somando tudo: salários, dividendos,
                aplicações e rendimentos isentos. A alíquota vai de 0% a 10%: (renda ÷ 60.000) − 10. A partir de R$ 1,2 milhão, 10%.
              </p>
              <p>
                <b className="text-noite">Descontos:</b> do valor bruto saem o IR da declaração, o IR exclusivo na fonte e o redutor. A retenção
                de 10% sobre os dividendos é uma antecipação: se passar do devido, volta na restituição.
              </p>
              <p>
                <b className="text-noite">Redutor:</b> a alíquota do sócio sobre os dividendos ({pct(r.aliquotaSocio)}) é somada à carga da
                empresa. O que passar de 34% é devolvido. Bancos e seguradoras usam 40% ou 45%.
              </p>
              <p>
                <b className="text-noite">Fora da base:</b> ganhos de capital, poupança, LCI, LCA, CRI, CRA, FII e Fiagro, herança e doações,
                indenizações e aposentadoria por doença grave.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
