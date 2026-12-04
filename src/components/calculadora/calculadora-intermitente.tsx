"use client";

import { useMemo, useState } from "react";
import { TABELAS, formatarReais, lerValor } from "@/lib/folha";
import { MINIMOS, calcularIntermitente } from "@/lib/intermitente";
import {
  BotaoImprimir,
  CampoDependentes,
  CampoNumero,
  CampoReais,
  Cartao,
  Chave,
  ComoCalculado,
  Destaque,
  Linha,
  Nota,
  Opcoes,
  Quadro,
} from "./campos";

export function CalculadoraIntermitente() {
  const [forma, setForma] = useState<"hora" | "dia">("hora");
  const [valor, setValor] = useState("");
  const [quantidade, setQuantidade] = useState(0);
  const [adicionais, setAdicionais] = useState("");
  const [dsr, setDsr] = useState(true);
  const [diasUteis, setDiasUteis] = useState(25);
  const [domingos, setDomingos] = useState(5);
  const [dependentes, setDependentes] = useState(0);

  const valorUnitario = lerValor(valor);
  const pronto = valorUnitario > 0 && quantidade > 0;

  const r = useMemo(
    () =>
      calcularIntermitente({
        forma,
        valorUnitario,
        quantidade,
        adicionais: lerValor(adicionais),
        dsr,
        diasUteis,
        domingosFeriados: domingos,
        dependentes,
      }),
    [forma, valorUnitario, quantidade, adicionais, dsr, diasUteis, domingos, dependentes],
  );

  const minimo = forma === "hora" ? MINIMOS.hora : MINIMOS.dia;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados da convocação">
        <div className="flex flex-col gap-5">
          <Opcoes
            rotulo="Forma de pagamento"
            valor={forma}
            onChange={setForma}
            opcoes={[
              { valor: "hora", rotulo: "Por hora" },
              { valor: "dia", rotulo: "Por dia" },
            ]}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoReais
              rotulo={forma === "hora" ? "Valor da hora" : "Valor da diária"}
              ajuda={`Mínimo de ${formatarReais(minimo)}, proporcional ao salário mínimo.`}
              valor={valor}
              onChange={setValor}
              destaque
            />
            <CampoNumero
              rotulo={forma === "hora" ? "Horas trabalhadas" : "Dias trabalhados"}
              ajuda="Somando as convocações do mês."
              valor={quantidade}
              onChange={setQuantidade}
              max={forma === "hora" ? 400 : 31}
              passo={forma === "hora" ? 0.5 : 1}
              sufixo={forma === "hora" ? "horas" : "dias"}
            />
          </div>
          <CampoReais
            rotulo="Adicionais do período"
            ajuda="Adicional noturno, horas extras, insalubridade etc., em reais. Opcional."
            valor={adicionais}
            onChange={setAdicionais}
          />
          <Chave
            rotulo="Pagar o DSR (descanso semanal remunerado)"
            ajuda="Proporcional aos domingos e feriados do mês."
            ligado={dsr}
            onChange={setDsr}
          />
          {dsr && (
            <div className="grid gap-5 sm:grid-cols-2">
              <CampoNumero rotulo="Dias úteis no mês" valor={diasUteis} onChange={(v) => setDiasUteis(Math.floor(v))} min={1} max={31} sufixo="dias" />
              <CampoNumero rotulo="Domingos e feriados" valor={domingos} onChange={(v) => setDomingos(Math.floor(v))} max={15} sufixo="dias" />
            </div>
          )}
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
        </div>
      </Cartao>

      <Cartao titulo="Recibo do período" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor líquido a receber"
          valor={pronto ? r.liquido : 0}
          apoio={pronto ? `Pago no fim do período de serviço · ${formatarReais(r.totalProventos)} bruto` : "Informe o valor e a quantidade trabalhada"}
        />

        {pronto && (
          <>
            <dl className="mt-3">
              {r.proventos.map((p) => (
                <Linha key={p.rotulo} rotulo={p.rotulo} detalhe={p.detalhe} valor={p.valor} tipo="provento" />
              ))}
              <Linha rotulo="Total bruto" valor={r.totalProventos} tipo="provento" />
              {r.descontos.map((d) => (
                <Linha key={d.rotulo} rotulo={d.rotulo} detalhe={d.detalhe} valor={d.valor} tipo="desconto" />
              ))}
              <Linha rotulo="Total de descontos" valor={r.totalDescontos} tipo="desconto" />
            </dl>

            <Quadro titulo="Para a empresa">
              <Linha rotulo="FGTS (8%)" detalhe="Sobre remuneração, adicionais, DSR e 13º · depositado na conta do empregado" valor={r.fgts} />
              <Linha rotulo="Custo do período" detalhe="Bruto + FGTS, sem o INSS patronal" valor={r.custoEmpresa} />
            </Quadro>

            {r.valorAbaixoDoMinimo && (
              <Nota tom="alerta">
                O valor {forma === "hora" ? "da hora" : "da diária"} está abaixo do mínimo de {formatarReais(minimo)}. O intermitente não
                pode ganhar menos, proporcionalmente, que o salário mínimo ({formatarReais(TABELAS.salarioMinimo)}) nem que os colegas na mesma
                função.
              </Nota>
            )}
            {r.abaixoDoMinimo && (
              <Nota tom="alerta">
                <b className="text-noite">Abaixo do salário mínimo no mês:</b> para este mês contar na aposentadoria, o empregado precisa
                completar o INSS. A diferença é de cerca de {formatarReais(r.complemento)} (7,5% do que falta para{" "}
                {formatarReais(TABELAS.salarioMinimo)}), paga por ele em guia própria da Receita. Também é possível somar a remuneração de
                meses diferentes.
              </Nota>
            )}

            <ComoCalculado>
              <p>
                <b className="text-noite">Pagamento imediato:</b> no fim de cada período de serviço o empregado recebe tudo de uma vez:
                remuneração, DSR, adicionais, férias proporcionais com 1/3 e 13º proporcional (CLT, art. 452-A, § 6º).
              </p>
              <p>
                <b className="text-noite">Férias e 13º:</b> 1/12 da remuneração do período cada um, mais 1/3 sobre as férias. A cada 12 meses o
                empregado tem direito a um mês de descanso, sem nova convocação, mas sem salário: ele já recebeu as férias aos poucos.
              </p>
              <p>
                <b className="text-noite">Impostos:</b> INSS e IR sobre remuneração, adicionais e DSR ({formatarReais(r.baseMensal)}). O 13º tem
                INSS e IR à parte. As férias pagas a cada convocação não têm INSS (Solução de Consulta Cosit 17/2019), nem IR ou FGTS. O IR
                considera {r.ir.usouSimplificado ? "o desconto simplificado" : "as deduções legais"}
                {r.ir.reducao > 0 ? " e a redução da Lei 15.270/2025" : ""}.
              </p>
              <p>
                <b className="text-noite">Várias convocações no mês:</b> some as horas ou dias de todas elas. INSS e IR são calculados sobre o total
                do mês.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
