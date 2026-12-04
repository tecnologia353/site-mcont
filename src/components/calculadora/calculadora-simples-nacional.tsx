"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import {
  ANEXOS,
  LIMITES,
  TIPOS_ATIVIDADE,
  TRIBUTOS,
  type TipoAtividade,
  calcularSimples,
  rbt12Proporcional,
} from "@/lib/simples-nacional";
import { BotaoImprimir, CampoNumero, CampoReais, CampoSelecao, Cartao, ComoCalculado, Destaque, Linha, Nota, Opcoes, Quadro, porcento } from "./campos";

type LinhaAtividade = { id: number; tipo: TipoAtividade; receita: string };

const pct = (v: number) => `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
const milhoes = (v: number) => `R$ ${(v / 1_000_000).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} mi`;

const SITUACOES = {
  ok: { tom: "neutro", texto: "Dentro do sublimite. ICMS e ISS seguem no DAS." },
  sublimiteProximoAno: {
    tom: "alerta",
    texto: "Passou do sublimite de R$ 3,6 milhões, mas em até 20%. A partir de janeiro, ICMS e ISS saem do DAS e são pagos à parte.",
  },
  sublimiteImediato: {
    tom: "alerta",
    texto: "Passou do sublimite em mais de 20%. ICMS e ISS saem do DAS já no mês seguinte.",
  },
  exclusaoProximoAno: {
    tom: "alerta",
    texto: "Passou do limite de R$ 4,8 milhões, em até 20%. A empresa sai do Simples em janeiro do ano que vem.",
  },
  exclusaoImediata: {
    tom: "alerta",
    texto: "Passou do limite de R$ 4,8 milhões em mais de 20%. A exclusão do Simples vale a partir do mês seguinte.",
  },
} as const;

export function CalculadoraSimplesNacional() {
  const [maduro, setMaduro] = useState<"sim" | "nao">("sim");
  const [rbt12, setRbt12] = useState("");
  const [mesesAnteriores, setMesesAnteriores] = useState(0);
  const [receitaAnterior, setReceitaAnterior] = useState("");
  const [folha, setFolha] = useState("");
  const [folhaMes, setFolhaMes] = useState("");
  const [rba, setRba] = useState("");
  const [atividades, setAtividades] = useState<LinhaAtividade[]>([{ id: 1, tipo: "III", receita: "" }]);

  const receitaMes = atividades.reduce((s, a) => s + lerValor(a.receita), 0);
  const inicio = maduro === "nao";

  const rbt12Usado = inicio
    ? rbt12Proporcional({ mesesAnteriores, receitaAnterior: lerValor(receitaAnterior), receitaMes })
    : lerValor(rbt12);
  // Em início de atividade, a folha é proporcionalizada da mesma forma que a receita.
  const folha12 = inicio
    ? rbt12Proporcional({ mesesAnteriores, receitaAnterior: lerValor(folha), receitaMes: lerValor(folhaMes) })
    : lerValor(folha);

  const r = useMemo(
    () =>
      calcularSimples({
        atividades: atividades.map((a) => ({ tipo: a.tipo, receita: lerValor(a.receita) })),
        rbt12: rbt12Usado,
        folha12,
        rba: lerValor(rba),
      }),
    [atividades, rbt12Usado, folha12, rba],
  );

  const pronto = receitaMes > 0 && rbt12Usado > 0;
  const temIV = r.linhas.some((l) => l.anexo === "IV");

  const mudar = (id: number, campo: Partial<LinhaAtividade>) =>
    setAtividades((lista) => lista.map((a) => (a.id === id ? { ...a, ...campo } : a)));
  const adicionar = () =>
    setAtividades((lista) => [...lista, { id: Math.max(...lista.map((a) => a.id)) + 1, tipo: "I", receita: "" }]);
  const remover = (id: number) => setAtividades((lista) => lista.filter((a) => a.id !== id));

  const opcoesTipo = (Object.keys(TIPOS_ATIVIDADE) as TipoAtividade[]).map((k) => ({ valor: k, rotulo: TIPOS_ATIVIDADE[k] }));
  const escala = LIMITES.limite * (1 + LIMITES.toleranciaExcesso);
  const fracaoTermometro = Math.min(1, r.rbaComMes / escala);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados da empresa">
        <div className="flex flex-col gap-5">
          <Opcoes
            rotulo="A empresa tem 12 meses ou mais de atividade?"
            valor={maduro}
            onChange={setMaduro}
            opcoes={[
              { valor: "sim", rotulo: "Sim" },
              { valor: "nao", rotulo: "Não, é nova" },
            ]}
          />

          {inicio ? (
            <>
              <CampoNumero
                rotulo="Meses de atividade antes deste"
                ajuda="Use 0 se este é o primeiro mês da empresa."
                valor={mesesAnteriores}
                onChange={(v) => setMesesAnteriores(Math.floor(v))}
                max={11}
                sufixo="meses"
              />
              {mesesAnteriores > 0 && (
                <CampoReais rotulo="Receita desde a abertura" ajuda="Soma do faturamento dos meses anteriores a este." valor={receitaAnterior} onChange={setReceitaAnterior} />
              )}
              <Nota>
                RBT12 proporcional: <b className="text-noite">{formatarReais(rbt12Usado)}</b>
                {mesesAnteriores > 0 ? ` (média de ${mesesAnteriores} meses × 12).` : " (receita deste mês × 12)."}
              </Nota>
            </>
          ) : (
            <CampoReais
              rotulo="Receita dos últimos 12 meses (RBT12)"
              ajuda="Faturamento dos 12 meses anteriores ao mês de apuração."
              valor={rbt12}
              onChange={setRbt12}
              destaque
            />
          )}

          <div className="flex flex-col gap-3">
            <span className="text-[13.5px] font-bold text-noite">Faturamento deste mês por atividade</span>
            {atividades.map((a, i) => (
              <div key={a.id} className="flex flex-col gap-3 rounded-item bg-fundo p-3.5 shadow-[inset_0_0_0_1px_var(--color-borda)]">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[12.5px] font-bold uppercase tracking-wide text-grafite">Atividade {i + 1}</span>
                  {atividades.length > 1 && (
                    <button type="button" onClick={() => remover(a.id)} className="text-[12.5px] font-bold text-[#b4232a] hover:underline">
                      Remover
                    </button>
                  )}
                </div>
                <CampoSelecao rotulo="Tipo" valor={a.tipo} onChange={(v) => mudar(a.id, { tipo: v })} opcoes={opcoesTipo} />
                <CampoReais rotulo="Receita no mês" valor={a.receita} onChange={(v) => mudar(a.id, { receita: v })} />
              </div>
            ))}
            {atividades.length < 5 && (
              <button
                type="button"
                onClick={adicionar}
                className="h-11 rounded-item border-2 border-dashed border-borda text-[13.5px] font-bold text-marinho transition-colors hover:border-azul"
              >
                + Adicionar atividade
              </button>
            )}
          </div>

          {r.temFatorR &&
            (inicio ? (
              <>
                {mesesAnteriores > 0 ? (
                  <CampoReais rotulo="Folha desde a abertura" ajuda="Salários, pró-labore, FGTS e INSS patronal dos meses anteriores." valor={folha} onChange={setFolha} />
                ) : (
                  <CampoReais rotulo="Folha deste mês" ajuda="Salários, pró-labore, FGTS e INSS patronal." valor={folhaMes} onChange={setFolhaMes} />
                )}
              </>
            ) : (
              <CampoReais
                rotulo="Folha dos últimos 12 meses"
                ajuda="Salários, pró-labore, FGTS e INSS patronal. Usada no Fator R."
                valor={folha}
                onChange={setFolha}
              />
            ))}

          <CampoReais
            rotulo="Receita no ano, até o mês anterior"
            ajuda="De janeiro até o mês passado. Opcional: mostra a distância dos limites do Simples."
            valor={rba}
            onChange={setRba}
          />
        </div>
      </Cartao>

      <Cartao titulo="DAS do mês" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor estimado do DAS"
          valor={pronto ? r.das : 0}
          apoio={pronto ? `Alíquota efetiva média de ${pct(r.efetivaMedia)} sobre ${formatarReais(r.receita)}` : "Informe a receita do mês e a dos últimos 12 meses"}
        />

        {pronto && (
          <>
            <dl className="mt-3">
              {r.linhas.map((l, i) => (
                <Linha
                  key={i}
                  rotulo={`${ANEXOS[l.anexo].nome} · ${ANEXOS[l.anexo].atividade}`}
                  detalhe={`${formatarReais(l.receita)} · ${l.aliq.faixa}ª faixa · nominal ${porcento(l.aliq.nominal)} · efetiva ${pct(l.aliq.efetiva)}`}
                  valor={l.valor}
                  tipo="provento"
                />
              ))}
            </dl>

            <Quadro titulo="Tributos dentro do DAS">
              {TRIBUTOS.filter((t) => r.porTributo[t] > 0).map((t) => (
                <Linha key={t} rotulo={t} detalhe={pct(r.porTributo[t] / r.receita)} valor={r.porTributo[t]} />
              ))}
            </Quadro>

            {r.temFatorR && r.comparacao && (
              <div className="mt-4 rounded-item bg-fundo px-4 py-3">
                <span className="rotulo">Fator R</span>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <strong className={`font-marca text-[26px] font-extrabold tabular-nums ${r.fatorR >= LIMITES.fatorR ? "text-[#1d7a46]" : "text-[#b4232a]"}`}>
                    {pct(r.fatorR)}
                  </strong>
                  <span className="text-[13px] font-semibold text-noite">Tributado no anexo {r.anexoFatorR}</span>
                </div>
                <div className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-borda" aria-hidden="true">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full ${r.fatorR >= LIMITES.fatorR ? "bg-[#1d7a46]" : "bg-[#d9822b]"}`}
                    style={{ width: `${Math.min(100, (r.fatorR / 0.4) * 100)}%` }}
                  />
                  <div className="absolute inset-y-0 w-0.5 bg-noite" style={{ left: `${(LIMITES.fatorR / 0.4) * 100}%` }} />
                </div>
                <dl className="mt-2">
                  <Linha rotulo="DAS se fosse anexo III" valor={r.comparacao.noIII} />
                  <Linha rotulo="DAS se fosse anexo V" valor={r.comparacao.noV} />
                </dl>
                <p className="mt-1 text-[13px] leading-relaxed text-grafite">
                  {r.fatorR >= LIMITES.fatorR
                    ? `Com a folha acima de 28% da receita, a empresa economiza ${formatarReais(r.comparacao.noV - r.comparacao.noIII)} neste mês. Mantenha a folha média em pelo menos ${formatarReais(r.comparacao.folhaMensalNecessaria)} por mês.`
                    : `Faltam ${formatarReais(r.comparacao.faltaNaFolha12)} na folha de 12 meses para chegar a 28%. No anexo III, o DAS desta atividade seria ${formatarReais(r.comparacao.noV - r.comparacao.noIII)} menor. Avalie o pró-labore com o seu contador.`}
                </p>
              </div>
            )}

            {lerValor(rba) > 0 && (
              <div className="mt-4 rounded-item bg-fundo px-4 py-3">
                <span className="rotulo">Limites do Simples</span>
                <p className="mt-1 text-[13.5px] text-noite">
                  Receita no ano, com este mês: <b className="tabular-nums">{formatarReais(r.rbaComMes)}</b>
                </p>
                <div
                  className="relative mt-3 h-3 rounded-full"
                  style={{ background: "linear-gradient(90deg, #cfe8d8 0%, #cfe8d8 55%, #f6dfb5 62.5%, #f2c1c1 83%, #e49a9a 100%)" }}
                  aria-hidden="true"
                >
                  <div className="absolute -top-1 h-5 w-1 rounded-full bg-noite" style={{ left: `calc(${fracaoTermometro * 100}% - 2px)` }} />
                </div>
                <div className="relative mt-1.5 h-4 text-[11.5px] font-semibold text-grafite">
                  <span className="absolute left-0">0</span>
                  <span className="absolute -translate-x-1/2" style={{ left: `${(LIMITES.sublimite / escala) * 100}%` }}>
                    {milhoes(LIMITES.sublimite)}
                  </span>
                  <span className="absolute right-0">{milhoes(escala)}</span>
                </div>
                <p className={`mt-2 text-[13px] leading-relaxed ${SITUACOES[r.situacao].tom === "alerta" ? "font-semibold text-[#7a3d0c]" : "text-grafite"}`}>
                  {SITUACOES[r.situacao].texto}
                </p>
              </div>
            )}

            {r.acimaDoSublimite && (
              <Nota tom="alerta">
                Com o RBT12 acima de {formatarReais(LIMITES.sublimite)}, o ICMS e o ISS são pagos fora do DAS, pelas regras normais do estado e
                do município. Esses valores não estão no cálculo.
              </Nota>
            )}
            {temIV && (
              <Nota>
                <b className="text-noite">Anexo IV:</b> o INSS patronal (CPP) não está no DAS. A empresa paga 20% sobre a folha e o pró-labore,
                mais o RAT, em guia separada.
              </Nota>
            )}

            <ComoCalculado>
              <p>
                <b className="text-noite">Alíquota efetiva:</b> (RBT12 × alíquota nominal − parcela a deduzir) ÷ RBT12. A faixa é definida pela
                receita dos últimos 12 meses ({formatarReais(rbt12Usado)}), e a alíquota é aplicada sobre a receita do mês.
              </p>
              {r.linhas.map((l, i) => (
                <p key={i}>
                  <b className="text-noite">{ANEXOS[l.anexo].nome}:</b> ({formatarReais(rbt12Usado)} × {porcento(l.aliq.nominal)} −{" "}
                  {formatarReais(l.aliq.deduzir)}) ÷ {formatarReais(rbt12Usado)} = {pct(l.aliq.efetiva)}
                  {l.aliq.issTravado && " (ISS limitado a 5%, com a diferença repassada aos tributos federais)"}.
                </p>
              ))}
              <p>
                <b className="text-noite">Não considerado:</b> ICMS-ST, monofásicos (PIS e Cofins), exportação, ISS fixo de sociedades de
                profissionais e retenções. Esses casos reduzem o DAS e pedem uma análise da nota fiscal.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
