"use client";

import { useMemo, useState } from "react";
import { TABELAS, formatarReais, lerValor } from "@/lib/folha";
import { calcularAluguel } from "@/lib/aluguel";
import { BotaoImprimir, CampoDependentes, CampoNumero, CampoReais, Cartao, ComoCalculado, Destaque, Linha, Nota, Quadro, porcento } from "./campos";

export function CalculadoraIrAluguel() {
  const [bruto, setBruto] = useState("");
  const [administracao, setAdministracao] = useState("");
  const [iptu, setIptu] = useState("");
  const [condominio, setCondominio] = useState("");
  const [parte, setParte] = useState(100);
  const [dependentes, setDependentes] = useState(0);

  const valorBruto = lerValor(bruto);
  const r = useMemo(
    () =>
      calcularAluguel({
        bruto: valorBruto,
        administracao: lerValor(administracao),
        iptu: lerValor(iptu),
        condominio: lerValor(condominio),
        parte: parte / 100,
        dependentes,
      }),
    [valorBruto, administracao, iptu, condominio, parte, dependentes],
  );

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do aluguel">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Valor mensal do aluguel" ajuda="Valor pago pela empresa inquilina, antes da retenção." valor={bruto} onChange={setBruto} destaque />
          <CampoReais rotulo="Taxa de administração" ajuda="Comissão da imobiliária. É dedutível." valor={administracao} onChange={setAdministracao} />
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoReais rotulo="IPTU do mês" ajuda="Só se for pago pelo proprietário." valor={iptu} onChange={setIptu} />
            <CampoReais rotulo="Condomínio" ajuda="Só se for pago pelo proprietário." valor={condominio} onChange={setCondominio} />
          </div>
          <CampoNumero
            rotulo="Sua parte no imóvel"
            ajuda="Com mais de um dono, o IR é retido de cada um, sobre a sua parte."
            valor={parte}
            onChange={setParte}
            min={1}
            max={100}
            sufixo="%"
          />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
        </div>
      </Cartao>

      <Cartao titulo="Demonstrativo" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Imposto de Renda a reter"
          valor={r.irrf.imposto}
          apoio={valorBruto ? `Você recebe ${formatarReais(r.recebido)} líquidos` : "Informe o valor do aluguel para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Aluguel bruto" valor={valorBruto} tipo="provento" />
          {r.exclusoes > 0 && <Linha rotulo="Despesas dedutíveis" detalhe="Administração, IPTU e condomínio" valor={r.exclusoes} tipo="desconto" />}
          {parte < 100 && <Linha rotulo="Rendimento do imóvel" valor={r.rendimentoImovel} />}
          <Linha rotulo="Seu rendimento tributável" detalhe={parte < 100 ? `${parte.toLocaleString("pt-BR")}% do imóvel` : undefined} valor={r.rendimento} />
          <Linha
            rotulo={r.irrf.usouSimplificado ? "Desconto simplificado" : "Dedução de dependentes"}
            valor={r.irrf.deducaoUsada}
            tipo="desconto"
          />
          <Linha rotulo="Base de cálculo do IR" valor={r.irrf.base} />
          <Linha
            rotulo="IRRF a reter"
            detalhe={
              valorBruto
                ? r.irrf.imposto
                  ? `Alíquota ${porcento(r.irrf.aliquota)} · efetiva ${porcento(r.irrf.imposto / (r.aluguelParte || 1))}`
                  : r.irrf.impostoTabela > 0
                    ? "Isento pela redução da Lei 15.270/2025"
                    : "Isento"
                : undefined
            }
            valor={r.irrf.imposto}
            tipo="desconto"
          />
        </dl>

        {valorBruto > 0 && (
          <>
            <Quadro titulo="O que chega ao proprietário">
              <Linha rotulo="Sua parte do aluguel" valor={r.aluguelParte} />
              {r.administracaoParte > 0 && <Linha rotulo="Taxa de administração" valor={r.administracaoParte} tipo="desconto" />}
              <Linha rotulo="IR retido pela empresa" valor={r.irrf.imposto} tipo="desconto" />
              <Linha rotulo="Valor recebido" valor={r.recebido} tipo="provento" />
            </Quadro>
            <Nota>
              <b className="text-noite">Recolhimento:</b> a empresa inquilina paga o IR retido em DARF com o código 3208 até o dia 20 do mês
              seguinte e informa o valor na EFD-Reinf. O proprietário usa o imposto retido na declaração anual.
            </Nota>
            <ComoCalculado>
              <p>
                <b className="text-noite">Base:</b> aluguel menos as despesas pagas pelo proprietário (art. 31 da IN RFB 1.500/2014), na
                proporção da sua parte = {formatarReais(r.rendimento)}.
              </p>
              <p>
                <b className="text-noite">Deduções:</b> vale o maior entre {formatarReais(TABELAS.deducaoDependente)} por dependente (
                {formatarReais(r.irrf.deducoesLegais)}) e o desconto simplificado de {formatarReais(TABELAS.descontoSimplificado)}.
              </p>
              <p>
                <b className="text-noite">IR pela tabela:</b> {formatarReais(r.irrf.impostoTabela)}
                {r.irrf.reducao > 0 && <> · redução da Lei 15.270/2025: − {formatarReais(r.irrf.reducao)}</>} · IR a reter:{" "}
                {formatarReais(r.irrf.imposto)}.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
