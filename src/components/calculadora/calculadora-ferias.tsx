"use client";

import { useMemo, useState } from "react";
import { TABELAS, formatarReais, lerValor } from "@/lib/folha";
import { FAIXAS_FALTAS, calcularFerias, diasDeDireito } from "@/lib/ferias";
import { BotaoImprimir, CampoDependentes, CampoNumero, CampoReais, Cartao, Chave, ComoCalculado, Destaque, Linha, Nota, porcento } from "./campos";

export function CalculadoraFerias() {
  const [salario, setSalario] = useState("");
  const [medias, setMedias] = useState("");
  const [dependentes, setDependentes] = useState(0);
  const [faltas, setFaltas] = useState(0);
  const [diasGozo, setDiasGozo] = useState(30);
  const [abono, setAbono] = useState(false);
  const [adiantar13, setAdiantar13] = useState(false);

  const valorSalario = lerValor(salario);
  const r = useMemo(
    () =>
      calcularFerias({
        salario: valorSalario,
        medias: lerValor(medias),
        dependentes,
        faltas,
        diasGozo,
        venderAbono: abono,
        adiantar13,
      }),
    [valorSalario, medias, dependentes, faltas, diasGozo, abono, adiantar13],
  );

  const direito = diasDeDireito(faltas);

  const mudarFaltas = (f: number) => {
    setFaltas(f);
    const novoDireito = diasDeDireito(f);
    setDiasGozo(novoDireito - (abono ? Math.floor(novoDireito / 3) : 0));
  };
  const mudarAbono = (v: boolean) => {
    setAbono(v);
    setDiasGozo(direito - (v ? Math.floor(direito / 3) : 0));
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados das férias">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Salário bruto mensal" ajuda="Salário registrado na carteira." valor={salario} onChange={setSalario} destaque />
          <CampoReais
            rotulo="Médias de variáveis"
            ajuda="Média mensal de horas extras, adicional noturno e comissões do período aquisitivo."
            valor={medias}
            onChange={setMedias}
          />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoNumero
              rotulo="Faltas injustificadas"
              ajuda={`No período aquisitivo. Com ${faltas} faltas: ${direito} dias de direito.`}
              valor={faltas}
              onChange={(v) => mudarFaltas(Math.floor(v))}
              max={60}
              sufixo="faltas"
            />
            <CampoNumero
              rotulo="Dias de descanso"
              ajuda={`Máximo de ${r.maxGozo} dias${abono ? ", já descontado o abono" : ""}.`}
              valor={Math.min(diasGozo, r.maxGozo)}
              onChange={(v) => setDiasGozo(Math.floor(v))}
              max={r.maxGozo}
              sufixo="dias"
            />
          </div>
          <Chave
            rotulo="Vender 1/3 das férias (abono)"
            ajuda="Converte um terço dos dias de direito em dinheiro, sem INSS nem IR."
            ligado={abono}
            onChange={mudarAbono}
          />
          <Chave
            rotulo="Adiantar a 1ª parcela do 13º"
            ajuda="Metade do salário, paga junto com as férias, sem descontos."
            ligado={adiantar13}
            onChange={setAdiantar13}
          />
        </div>
      </Cartao>

      <Cartao titulo="Recibo de férias" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor líquido a receber"
          valor={r.liquido}
          apoio={valorSalario ? `${r.diasGozo} dias de descanso${r.diasAbono ? ` + ${r.diasAbono} dias vendidos` : ""}` : "Informe o salário para calcular"}
        />
        <dl className="mt-3">
          <Linha rotulo="Férias" detalhe={`${r.diasGozo} dias × ${formatarReais(r.remuneracao / 30)}`} valor={r.ferias} tipo="provento" />
          <Linha rotulo="1/3 constitucional" valor={r.terco} tipo="provento" />
          {r.diasAbono > 0 && (
            <>
              <Linha rotulo="Abono pecuniário" detalhe={`${r.diasAbono} dias · isento`} valor={r.abono} tipo="provento" />
              <Linha rotulo="1/3 sobre o abono" detalhe="Isento" valor={r.tercoAbono} tipo="provento" />
            </>
          )}
          {r.adiantamento13 > 0 && <Linha rotulo="Adiantamento do 13º" detalhe="50% · sem descontos agora" valor={r.adiantamento13} tipo="provento" />}
          <Linha rotulo="INSS" detalhe={r.inss.total ? `Sobre férias + 1/3 (${formatarReais(r.tributavel)})` : undefined} valor={r.inss.total} tipo="desconto" />
          <Linha
            rotulo="Imposto de Renda (IRRF)"
            detalhe={
              valorSalario
                ? r.irrf.imposto
                  ? `Base ${formatarReais(r.irrf.base)} · alíquota ${porcento(r.irrf.aliquota)}`
                  : r.irrf.impostoTabela > 0
                    ? "Isento pela redução da Lei 15.270/2025"
                    : "Isento"
                : undefined
            }
            valor={r.irrf.imposto}
            tipo="desconto"
          />
          <Linha rotulo="Total de descontos" valor={r.descontos} tipo="desconto" />
        </dl>

        {valorSalario > 0 && (
          <>
            {r.direito === 0 && (
              <Nota tom="alerta">Com mais de 32 faltas injustificadas no período aquisitivo, o empregado perde o direito às férias (art. 130 da CLT).</Nota>
            )}
            <Nota>
              <b className="text-noite">Prazo de pagamento:</b> até 2 dias antes do início das férias (art. 145 da CLT). O atraso obriga a
              empresa a pagar em dobro.
            </Nota>
            <ComoCalculado>
              <p>
                <b className="text-noite">Dias de direito:</b>{" "}
                {FAIXAS_FALTAS.map((f) => `até ${f.ate} faltas, ${f.dias} dias`).join("; ")}; acima disso, sem
                férias.
              </p>
              <p>
                <b className="text-noite">Valor do dia:</b> (salário {formatarReais(valorSalario)} + médias{" "}
                {formatarReais(lerValor(medias))}) ÷ 30 = {formatarReais(r.remuneracao / 30)}.
              </p>
              <p>
                <b className="text-noite">INSS e IR:</b> incidem só sobre férias + 1/3 ({formatarReais(r.tributavel)}). O IR das férias é
                calculado separado do salário do mês, com{" "}
                {r.irrf.usouSimplificado
                  ? `o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}`
                  : `as deduções legais de ${formatarReais(r.irrf.deducoesLegais)}`}
                {r.irrf.reducao > 0 && <> e a redução da Lei 15.270/2025 (− {formatarReais(r.irrf.reducao)})</>}.
              </p>
              <p>
                <b className="text-noite">INSS no mês:</b> na folha, o INSS considera férias e salário do mês juntos, até o teto. Se as férias
                cruzarem dois meses, o valor exato pode variar alguns reais.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
