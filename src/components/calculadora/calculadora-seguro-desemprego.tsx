"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import { SEGURO, type Solicitacao, calcularSeguro } from "@/lib/seguro-desemprego";
import { BotaoImprimir, CampoNumero, CampoReais, Cartao, ComoCalculado, Destaque, Linha, Nota, Opcoes } from "./campos";

export function CalculadoraSeguroDesemprego() {
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");
  const [s3, setS3] = useState("");
  const [meses, setMeses] = useState(12);
  const [solicitacao, setSolicitacao] = useState<Solicitacao>("1");

  const r = useMemo(
    () => calcularSeguro({ salarios: [lerValor(s1), lerValor(s2), lerValor(s3)], meses, solicitacao }),
    [s1, s2, s3, meses, solicitacao],
  );

  const informou = r.media > 0;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Seus dados">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Último salário" ajuda="Salário bruto do mês anterior à demissão." valor={s1} onChange={setS1} destaque />
          <CampoReais rotulo="Penúltimo salário" valor={s2} onChange={setS2} />
          <CampoReais rotulo="Antepenúltimo salário" ajuda="Se trabalhou menos de 3 meses, deixe em branco." valor={s3} onChange={setS3} />
          <CampoNumero
            rotulo="Meses trabalhados"
            ajuda="Com carteira assinada, nos últimos 36 meses."
            valor={meses}
            onChange={(v) => setMeses(Math.floor(v))}
            max={36}
            sufixo="meses"
          />
          <Opcoes
            rotulo="Qual solicitação é esta?"
            valor={solicitacao}
            onChange={setSolicitacao}
            opcoes={[
              { valor: "1", rotulo: "1ª vez" },
              { valor: "2", rotulo: "2ª vez" },
              { valor: "3", rotulo: "3ª ou mais" },
            ]}
          />
        </div>
      </Cartao>

      <Cartao titulo="Seu seguro-desemprego" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor de cada parcela"
          valor={r.temDireito ? r.parcela.valor : 0}
          apoio={
            !informou
              ? "Informe os salários para calcular"
              : r.temDireito
                ? `${r.parcelas} parcelas · total de ${formatarReais(r.total)}`
                : "Sem direito com os meses informados"
          }
        />
        <dl className="mt-3">
          <Linha rotulo="Média salarial" detalhe={informou ? `Dos ${r.salariosNaMedia} últimos salários` : undefined} valor={r.media} />
          <Linha rotulo="Valor da parcela" detalhe={informou ? `Faixa ${r.parcela.faixa}${r.parcela.noPiso ? " · no piso" : ""}` : undefined} valor={r.temDireito ? r.parcela.valor : 0} tipo="provento" />
          <Linha rotulo={`Total (${r.parcelas} parcelas)`} valor={r.total} tipo="provento" />
        </dl>

        {informou && !r.temDireito && (
          <Nota tom="alerta">
            Na {solicitacao === "3" ? "3ª solicitação ou mais" : `${solicitacao}ª solicitação`}, é preciso ter trabalhado pelo menos{" "}
            {r.regra.carencia} meses nos {r.regra.janela} meses antes da demissão.
          </Nota>
        )}

        {informou && (
          <>
            <Nota>
              <b className="text-noite">Prazo para pedir:</b> do 7º ao 120º dia após a demissão sem justa causa, pela Carteira de Trabalho
              Digital ou pelo portal gov.br.
            </Nota>
            <ComoCalculado>
              <p>
                <b className="text-noite">Até {formatarReais(SEGURO.faixa1Ate)}:</b> média × 0,8.
              </p>
              <p>
                <b className="text-noite">De {formatarReais(SEGURO.faixa1Ate + 0.01)} a {formatarReais(SEGURO.faixa2Ate)}:</b> o que passar de{" "}
                {formatarReais(SEGURO.faixa1Ate)} × 0,5, mais {formatarReais(SEGURO.faixa2Fixo)}.
              </p>
              <p>
                <b className="text-noite">Acima de {formatarReais(SEGURO.faixa2Ate)}:</b> {formatarReais(SEGURO.teto)} (teto). Nenhuma
                parcela fica abaixo do salário mínimo, {formatarReais(SEGURO.piso)}.
              </p>
              <p>
                <b className="text-noite">Número de parcelas:</b> 3 parcelas de 6 (ou 9) a 11 meses trabalhados, 4 de 12 a 23 meses e 5 a
                partir de 24 meses, conforme a solicitação.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
