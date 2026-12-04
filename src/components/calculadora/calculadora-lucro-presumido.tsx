"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import { ANOS, ATIVIDADES, PRESUMIDO, type Ano, type Atividade, calcularPresumido } from "@/lib/lucro-presumido";
import { BotaoImprimir, CampoNumero, CampoReais, CampoSelecao, Cartao, ComoCalculado, Destaque, Linha, Nota, Opcoes, Quadro, porcento } from "./campos";

type LinhaAtividade = { id: number; tipo: Atividade; receita: string };

const pct = (v: number) => `${(v * 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
const TRIMESTRES = ["1º", "2º", "3º", "4º"];
const MESES_TRIMESTRE = ["janeiro a março", "abril a junho", "julho a setembro", "outubro a dezembro"];

export function CalculadoraLucroPresumido() {
  const [ano, setAno] = useState<`${Ano}`>("2026");
  const [trimestre, setTrimestre] = useState("0");
  const [anteriores, setAnteriores] = useState(["", "", ""]);
  const [atividades, setAtividades] = useState<LinhaAtividade[]>([{ id: 1, tipo: "servicos", receita: "" }]);
  const [outras, setOutras] = useState("");
  const [iss, setIss] = useState(0);

  const t = Number(trimestre);
  const anoNum = Number(ano) as Ano;

  const r = useMemo(
    () =>
      calcularPresumido({
        ano: anoNum,
        trimestre: t,
        atividades: atividades.map((a) => ({ tipo: a.tipo, receita: lerValor(a.receita) })),
        receitasAnteriores: anteriores.map(lerValor),
        outrasReceitas: lerValor(outras),
        aliquotaIss: iss / 100,
      }),
    [anoNum, t, atividades, anteriores, outras, iss],
  );

  const pronto = r.receita > 0;
  const lei = ANOS[anoNum].lei;
  const csllSemAcrescimo = r.acrescimoCsll === 0;

  const mudar = (id: number, campo: Partial<LinhaAtividade>) =>
    setAtividades((lista) => lista.map((a) => (a.id === id ? { ...a, ...campo } : a)));
  const adicionar = () =>
    setAtividades((lista) => [...lista, { id: Math.max(...lista.map((a) => a.id)) + 1, tipo: "comercio", receita: "" }]);
  const remover = (id: number) => setAtividades((lista) => lista.filter((a) => a.id !== id));
  const mudarAnterior = (i: number, v: string) => setAnteriores((lista) => lista.map((x, k) => (k === i ? v : x)));

  const opcoesTipo = (Object.keys(ATIVIDADES) as Atividade[]).map((k) => ({ valor: k, rotulo: ATIVIDADES[k].rotulo }));

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do trimestre">
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-[auto_1fr]">
            <Opcoes
              rotulo="Ano"
              valor={ano}
              onChange={setAno}
              opcoes={[
                { valor: "2026", rotulo: "2026" },
                { valor: "2027", rotulo: "2027" },
              ]}
            />
            <Opcoes
              rotulo="Trimestre"
              valor={trimestre}
              onChange={setTrimestre}
              opcoes={TRIMESTRES.map((nome, i) => ({ valor: String(i), rotulo: nome }))}
            />
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-[13.5px] font-bold text-noite">Faturamento do trimestre por atividade</span>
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
                <CampoReais
                  rotulo={`Receita bruta de ${MESES_TRIMESTRE[t]}`}
                  valor={a.receita}
                  onChange={(v) => mudar(a.id, { receita: v })}
                />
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

          {t > 0 && (
            <div className="flex flex-col gap-3">
              <span className="text-[13.5px] font-bold text-noite">Receita bruta dos trimestres anteriores de {ano}</span>
              <span className="-mt-2 text-[12.5px] text-grafite">
                O limite de R$ 1,25 milhão que sobrou num trimestre passa para os seguintes.
              </span>
              <div className="grid gap-4 sm:grid-cols-3">
                {TRIMESTRES.slice(0, t).map((nome, i) => (
                  <CampoReais key={nome} rotulo={`${nome} trimestre`} valor={anteriores[i]} onChange={(v) => mudarAnterior(i, v)} />
                ))}
              </div>
            </div>
          )}

          <CampoReais
            rotulo="Outras receitas do trimestre"
            ajuda="Rendimentos financeiros, ganhos de capital, multas recebidas. Entram inteiras na base do IRPJ e da CSLL."
            valor={outras}
            onChange={setOutras}
          />
          <CampoNumero
            rotulo="Alíquota de ISS do município"
            ajuda="Sobre as receitas de serviço, de 2% a 5%. Deixe 0 para não calcular."
            valor={iss}
            onChange={(v) => setIss(Math.min(5, Math.max(0, v)))}
            max={5}
            passo={0.5}
            sufixo="%"
          />
        </div>
      </Cartao>

      <Cartao titulo={`Impostos do ${TRIMESTRES[t]} trimestre`} acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Total de impostos no trimestre"
          valor={pronto ? r.total : 0}
          apoio={pronto ? `Carga de ${pct(r.aliquotaEfetiva)} sobre ${formatarReais(r.receita)} de faturamento` : "Informe o faturamento do trimestre"}
        />

        {pronto && (
          <>
            <dl className="mt-3">
              <Linha rotulo="IRPJ" detalhe={`15% sobre a base de ${formatarReais(r.baseIrpj)}`} valor={r.tributos.irpj} tipo="desconto" />
              {r.tributos.adicional > 0 && (
                <Linha
                  rotulo="Adicional do IRPJ"
                  detalhe={`10% sobre o que passa de ${formatarReais(PRESUMIDO.limiteAdicional)} no trimestre`}
                  valor={r.tributos.adicional}
                  tipo="desconto"
                />
              )}
              <Linha rotulo="CSLL" detalhe={`9% sobre a base de ${formatarReais(r.baseCsll)}`} valor={r.tributos.csll} tipo="desconto" />
              <Linha rotulo="PIS" detalhe="0,65% sobre o faturamento · pago todo mês" valor={r.tributos.pis} tipo="desconto" />
              <Linha rotulo="Cofins" detalhe="3% sobre o faturamento · pago todo mês" valor={r.tributos.cofins} tipo="desconto" />
              {r.tributos.iss > 0 && (
                <Linha rotulo="ISS" detalhe={`${porcento(iss / 100)} sobre ${formatarReais(r.receitaServicos)} de serviços · pago todo mês`} valor={r.tributos.iss} tipo="desconto" />
              )}
            </dl>

            <Quadro titulo="Base de cálculo por atividade">
              {r.linhas.map((l, i) => (
                <Linha
                  key={i}
                  rotulo={l.rotulo}
                  detalhe={`${formatarReais(l.receita)} · IRPJ ${porcento(l.percIrpj)} · CSLL ${porcento(l.percCsll)}${l.acrescimoBase > 0 ? ` · com acréscimo sobre ${formatarReais(l.excIrpj)}` : ""}`}
                  valor={l.baseIrpj}
                />
              ))}
              {lerValor(outras) > 0 && <Linha rotulo="Outras receitas" detalhe="Entram inteiras na base" valor={lerValor(outras)} />}
            </Quadro>

            <div className="mt-4 rounded-item bg-fundo px-4 py-3">
              <span className="rotulo">Acréscimo da {lei}</span>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <strong className={`font-marca text-[22px] font-extrabold tabular-nums ${r.excedenteIrpj > 0 ? "text-[#b4232a]" : "text-[#1d7a46]"}`}>
                  {r.excedenteIrpj > 0 ? `+ ${formatarReais(r.custoAcrescimo)}` : "Sem acréscimo"}
                </strong>
                <span className="text-[13px] font-semibold text-noite">
                  Presunção +{porcento(r.acrescimoIrpj)} acima do limite
                </span>
              </div>
              <div className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-borda" aria-hidden="true">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full ${r.excedenteIrpj > 0 ? "bg-[#d9822b]" : "bg-[#1d7a46]"}`}
                  style={{ width: `${Math.min(100, (r.receita / Math.max(r.limiteIrpj, 1)) * 100)}%` }}
                />
              </div>
              <dl className="mt-2">
                <Linha rotulo="Limite do trimestre (IRPJ)" detalhe="R$ 1,25 milhão mais a sobra dos trimestres anteriores" valor={r.limiteIrpj} />
                <Linha rotulo="Receita acima do limite (IRPJ)" valor={r.excedenteIrpj} />
                {!csllSemAcrescimo && r.limiteCsll !== r.limiteIrpj && <Linha rotulo="Limite do trimestre (CSLL)" valor={r.limiteCsll} />}
              </dl>
              <p className="mt-1 text-[13px] leading-relaxed text-grafite">
                {r.excedenteIrpj > 0
                  ? `A receita acima do limite tem os percentuais de presunção aumentados em ${porcento(r.acrescimoIrpj)}. Isso custa ${formatarReais(r.custoAcrescimo)} a mais de IRPJ e CSLL neste trimestre.`
                  : `Faturamento dentro do limite. Sobram ${formatarReais(r.limiteIrpj - r.receita)} que passam para o próximo trimestre de ${ano}.`}
                {csllSemAcrescimo && " Na CSLL, o acréscimo só vale a partir de abril de 2026."}
                {anoNum === 2027 && t === 0 && " Na CSLL do 1º trimestre de 2027, o acréscimo é de 10% em janeiro e fevereiro e de 20% em março; a conta usa a média."}
              </p>
            </div>

            <Nota>
              <b className="text-noite">Em discussão na Justiça:</b> o acréscimo é questionado em ações no STF e algumas empresas têm liminares
              para não pagá-lo. Converse com o seu contador antes de decidir.
            </Nota>

            <ComoCalculado>
              <p>
                <b className="text-noite">Presunção:</b> o lucro não é apurado pela contabilidade. A Receita presume que ele é um percentual do
                faturamento: 8% no comércio e na indústria, 32% nos serviços (no IRPJ). A CSLL usa 12% ou 32%.
              </p>
              <p>
                <b className="text-noite">{lei}:</b> a receita que passa de R$ 5 milhões no ano (R$ 1,25 milhão por trimestre) tem os
                percentuais aumentados em {porcento(r.acrescimoIrpj)}. Nos serviços, 32% vira {porcento(0.32 * (1 + r.acrescimoIrpj))}. Com mais
                de uma atividade, o excedente é dividido pela participação de cada uma no faturamento.
              </p>
              <p>
                <b className="text-noite">Impostos:</b> IRPJ de 15% sobre a base, mais 10% do que passar de R$ 60 mil no trimestre; CSLL de 9%.
                PIS (0,65%) e Cofins (3%) são cumulativos, sem créditos, e são pagos todo mês.
              </p>
              <p>
                <b className="text-noite">Não considerado:</b> ICMS, IPI, INSS sobre a folha, retenções na fonte, PIS e Cofins monofásicos e o
                percentual de 16% para pequenos prestadores de serviço.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
