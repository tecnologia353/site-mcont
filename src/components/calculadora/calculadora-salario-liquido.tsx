"use client";

import { useMemo, useState } from "react";
import { TABELAS, calcularSalarioLiquido, formatarReais, lerValor } from "@/lib/folha";
import { BotaoImprimir, CampoDependentes, CampoReais, Cartao, Chave, Destaque, Linha, porcento } from "./campos";

export function CalculadoraSalarioLiquido() {
  const [bruto, setBruto] = useState("");
  const [dependentes, setDependentes] = useState(0);
  const [pensao, setPensao] = useState("");
  const [outros, setOutros] = useState("");
  const [vt, setVt] = useState(false);

  const valorBruto = lerValor(bruto);
  const r = useMemo(
    () =>
      calcularSalarioLiquido({
        bruto: valorBruto,
        dependentes,
        pensao: lerValor(pensao),
        valeTransporte: vt,
        outrosDescontos: lerValor(outros),
      }),
    [valorBruto, dependentes, pensao, vt, outros],
  );

  const irDetalhe = r.irrf.imposto
    ? `Base ${formatarReais(r.irrf.base)} · alíquota ${porcento(r.irrf.aliquota)}`
    : r.irrf.impostoTabela > 0
      ? "Isento pela redução da Lei 15.270/2025"
      : "Isento";

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Seus dados">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Salário bruto mensal" ajuda="Valor registrado na carteira, antes dos descontos." valor={bruto} onChange={setBruto} destaque />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
          <Chave
            rotulo="Descontar vale-transporte"
            ajuda={`Desconto de até ${porcento(TABELAS.valeTransporte)} do salário bruto.`}
            ligado={vt}
            onChange={setVt}
          />
          <CampoReais rotulo="Pensão alimentícia" ajuda="Determinada judicialmente. Também reduz a base do IR." valor={pensao} onChange={setPensao} />
          <CampoReais rotulo="Outros descontos" ajuda="Plano de saúde, refeição, empréstimo consignado etc." valor={outros} onChange={setOutros} />
        </div>
      </Cartao>

      <Cartao titulo="Demonstrativo" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Salário líquido"
          valor={r.liquido}
          apoio={valorBruto ? `${porcento(r.liquido / valorBruto)} do salário bruto` : "Informe o salário bruto para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Salário bruto" valor={valorBruto} tipo="provento" />
          <Linha
            rotulo="INSS"
            detalhe={r.inss.noTeto ? "Limitado ao teto do INSS" : r.inss.total ? `Alíquota efetiva ${porcento(r.inss.total / valorBruto)}` : undefined}
            valor={r.inss.total}
            tipo="desconto"
          />
          <Linha rotulo="Imposto de Renda (IRRF)" detalhe={valorBruto ? irDetalhe : undefined} valor={r.irrf.imposto} tipo="desconto" />
          {vt && <Linha rotulo="Vale-transporte" detalhe={porcento(TABELAS.valeTransporte)} valor={r.valeTransporte} tipo="desconto" />}
          {lerValor(pensao) > 0 && <Linha rotulo="Pensão alimentícia" valor={lerValor(pensao)} tipo="desconto" />}
          {lerValor(outros) > 0 && <Linha rotulo="Outros descontos" valor={lerValor(outros)} tipo="desconto" />}
          <Linha rotulo="Total de descontos" valor={r.descontos} tipo="desconto" />
        </dl>

        {valorBruto > 0 && (
          <>
            <details className="group mt-4 rounded-item bg-fundo px-4 py-3 text-[13.5px] text-grafite">
              <summary className="cursor-pointer font-bold text-noite marker:text-azul">Como o cálculo foi feito</summary>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed">
                <div>
                  <b className="text-noite">INSS por faixa</b>
                  <ul className="mt-1 flex flex-col gap-0.5 tabular-nums">
                    {r.inss.faixas.map((f) => (
                      <li key={f.aliquota} className="flex justify-between gap-3">
                        <span>
                          {porcento(f.aliquota)} sobre {formatarReais(f.base)}
                        </span>
                        <span>{formatarReais(f.valor)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p>
                  <b className="text-noite">Base do IR:</b> salário bruto menos{" "}
                  {r.irrf.usouSimplificado
                    ? `o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}, mais vantajoso que as deduções legais (${formatarReais(r.irrf.deducoesLegais)})`
                    : `as deduções legais (INSS, dependentes e pensão), que somam ${formatarReais(r.irrf.deducoesLegais)}`}
                  {" "}= {formatarReais(r.irrf.base)}.
                </p>
                <p>
                  <b className="text-noite">IR pela tabela:</b> {formatarReais(r.irrf.impostoTabela)}
                  {r.irrf.reducao > 0 && <> · redução da Lei 15.270/2025: − {formatarReais(r.irrf.reducao)}</>} · IR devido:{" "}
                  {formatarReais(r.irrf.imposto)}.
                </p>
              </div>
            </details>
            <p className="mt-4 rounded-item bg-fundo px-4 py-3 text-[13px] text-grafite">
              <b className="text-noite">FGTS do mês:</b> {formatarReais(r.fgts)} ({porcento(TABELAS.fgts)}). É depositado pela empresa e
              não sai do seu salário.
            </p>
          </>
        )}
      </Cartao>
    </div>
  );
}
