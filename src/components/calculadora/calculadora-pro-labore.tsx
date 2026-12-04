"use client";

import { useMemo, useState } from "react";
import { TABELAS, calcularProLabore, formatarReais, lerValor } from "@/lib/folha";
import { BotaoImprimir, CampoDependentes, CampoReais, Cartao, Chave, Destaque, Linha, porcento } from "./campos";

export function CalculadoraProLabore() {
  const [valor, setValor] = useState("");
  const [dependentes, setDependentes] = useState(0);
  const [pensao, setPensao] = useState("");
  const [simples, setSimples] = useState(true);

  const bruto = lerValor(valor);
  const r = useMemo(
    () => calcularProLabore({ valor: bruto, dependentes, pensao: lerValor(pensao), simples }),
    [bruto, dependentes, pensao, simples],
  );

  const irDetalhe = r.irrf.imposto
    ? `Base ${formatarReais(r.irrf.base)} · alíquota ${porcento(r.irrf.aliquota)}`
    : r.irrf.impostoTabela > 0
      ? "Isento pela redução da Lei 15.270/2025"
      : "Isento";

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do pró-labore">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Valor bruto do pró-labore" ajuda="Remuneração mensal do sócio que trabalha na empresa." valor={valor} onChange={setValor} destaque />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
          <CampoReais rotulo="Pensão alimentícia" ajuda="Determinada judicialmente. Também reduz a base do IR." valor={pensao} onChange={setPensao} />
          <Chave
            rotulo="Empresa no Simples Nacional"
            ajuda={`Nos anexos I, II, III e V não há a contribuição patronal de ${porcento(TABELAS.cppPatronal)} sobre o pró-labore. Desligue para Lucro Presumido, Lucro Real ou anexo IV.`}
            ligado={simples}
            onChange={setSimples}
          />
        </div>
      </Cartao>

      <Cartao titulo="Demonstrativo" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Pró-labore líquido"
          valor={r.liquido}
          apoio={bruto ? `${porcento(r.liquido / bruto)} do valor bruto` : "Informe o valor bruto para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Pró-labore bruto" valor={bruto} tipo="provento" />
          <Linha
            rotulo="INSS do sócio"
            detalhe={r.inss.noTeto ? `${porcento(TABELAS.inssContribuinteIndividual)} limitado ao teto do INSS` : `${porcento(TABELAS.inssContribuinteIndividual)} do valor bruto`}
            valor={r.inss.total}
            tipo="desconto"
          />
          <Linha rotulo="Imposto de Renda (IRRF)" detalhe={bruto ? irDetalhe : undefined} valor={r.irrf.imposto} tipo="desconto" />
          {lerValor(pensao) > 0 && <Linha rotulo="Pensão alimentícia" valor={lerValor(pensao)} tipo="desconto" />}
          <Linha rotulo="Total de descontos" valor={r.descontos} tipo="desconto" />
        </dl>

        {bruto > 0 && (
          <>
            <div className="mt-4 rounded-item bg-fundo px-4 py-3">
              <span className="rotulo">Custo para a empresa</span>
              <dl className="mt-1">
                <Linha rotulo="Pró-labore bruto" valor={bruto} />
                <Linha
                  rotulo="INSS patronal (CPP)"
                  detalhe={simples ? "Já incluído no DAS do Simples" : `${porcento(TABELAS.cppPatronal)} sobre o pró-labore`}
                  valor={r.cpp}
                />
                <Linha rotulo="Custo total" valor={r.custoEmpresa} tipo="provento" />
              </dl>
            </div>
            <details className="mt-4 rounded-item bg-fundo px-4 py-3 text-[13.5px] text-grafite">
              <summary className="cursor-pointer font-bold text-noite marker:text-azul">Como o cálculo foi feito</summary>
              <div className="mt-3 flex flex-col gap-3 leading-relaxed">
                <p>
                  <b className="text-noite">INSS:</b> {porcento(TABELAS.inssContribuinteIndividual)} sobre{" "}
                  {formatarReais(r.inss.base)}
                  {r.inss.noTeto && <> (teto de {formatarReais(TABELAS.tetoInss)})</>} = {formatarReais(r.inss.total)}. O pró-labore não
                  tem FGTS.
                </p>
                <p>
                  <b className="text-noite">Base do IR:</b> pró-labore menos{" "}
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
          </>
        )}
      </Cartao>
    </div>
  );
}
