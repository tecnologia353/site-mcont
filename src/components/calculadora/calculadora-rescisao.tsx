"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import {
  MOTIVOS,
  type Motivo,
  type TipoAviso,
  type Vencidas,
  calcularRescisao,
  diaDaSemana,
  formatarData,
  lerData,
} from "@/lib/rescisao";
import {
  BotaoImprimir,
  CampoData,
  CampoDependentes,
  CampoNumero,
  CampoReais,
  CampoSelecao,
  Cartao,
  Chave,
  ComoCalculado,
  Destaque,
  Linha,
  Nota,
  Opcoes,
  Quadro,
  porcento,
} from "./campos";

const OPCOES_AVISO: Record<"semJusta" | "pedido", { valor: TipoAviso; rotulo: string }[]> = {
  semJusta: [
    { valor: "trabalhado", rotulo: "Trabalhado" },
    { valor: "indenizado", rotulo: "Indenizado" },
  ],
  pedido: [
    { valor: "trabalhado", rotulo: "Cumprido" },
    { valor: "indenizado", rotulo: "Não cumprido" },
    { valor: "dispensado", rotulo: "Dispensado" },
  ],
};

export function CalculadoraRescisao() {
  const [motivo, setMotivo] = useState<Motivo>("semJusta");
  const [admissao, setAdmissao] = useState("");
  const [dataAviso, setDataAviso] = useState("");
  const [fimPrevisto, setFimPrevisto] = useState("");
  const [tipoAviso, setTipoAviso] = useState<TipoAviso>("indenizado");
  const [salario, setSalario] = useState("");
  const [dependentes, setDependentes] = useState(0);
  const [saldoFgts, setSaldoFgts] = useState("");
  const [vencidas, setVencidas] = useState<Vencidas>("nenhuma");
  const [faltas, setFaltas] = useState(0);
  const [adiantamento13, setAdiantamento13] = useState("");
  const [art480, setArt480] = useState(false);
  const [outros, setOutros] = useState("");

  const m = MOTIVOS[motivo];
  const opcoesAviso = motivo === "semJusta" || motivo === "pedido" ? OPCOES_AVISO[motivo] : null;
  const avisoValido = opcoesAviso?.some((o) => o.valor === tipoAviso) ? tipoAviso : "indenizado";

  const dAdmissao = lerData(admissao);
  const dAviso = lerData(dataAviso);
  const dFim = lerData(fimPrevisto);
  const valorSalario = lerValor(salario);
  const datasOk = dAdmissao && dAviso && dAviso >= dAdmissao;
  const pronto = Boolean(datasOk && valorSalario > 0 && (!m.contratoPrazo || dFim));

  const r = useMemo(() => {
    if (!pronto || !dAdmissao || !dAviso) return null;
    return calcularRescisao({
      motivo,
      admissao: dAdmissao,
      dataAviso: dAviso,
      tipoAviso: avisoValido,
      fimPrevisto: dFim,
      salario: valorSalario,
      dependentes,
      saldoFgts: lerValor(saldoFgts),
      vencidas,
      faltas,
      adiantamento13: lerValor(adiantamento13),
      descontarArt480: art480,
      outrosDescontos: lerValor(outros),
    });
  }, [pronto, motivo, dAdmissao, dAviso, avisoValido, dFim, valorSalario, dependentes, saldoFgts, vencidas, faltas, adiantamento13, art480, outros]);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do contrato">
        <div className="flex flex-col gap-5">
          <CampoSelecao
            rotulo="Motivo do desligamento"
            valor={motivo}
            onChange={setMotivo}
            opcoes={(Object.keys(MOTIVOS) as Motivo[]).map((k) => ({ valor: k, rotulo: MOTIVOS[k].rotulo }))}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoData rotulo="Data de admissão" valor={admissao} onChange={setAdmissao} />
            <CampoData
              rotulo={m.aviso ? "Data do aviso prévio" : "Data do desligamento"}
              ajuda={m.aviso ? "Dia em que o aviso foi comunicado." : "Último dia do contrato."}
              valor={dataAviso}
              onChange={setDataAviso}
            />
          </div>
          {m.contratoPrazo && (
            <CampoData rotulo="Data prevista para o fim do contrato" ajuda="Usada para calcular a metade dos dias restantes." valor={fimPrevisto} onChange={setFimPrevisto} />
          )}
          {opcoesAviso && (
            <Opcoes
              rotulo="Aviso prévio"
              ajuda={
                motivo === "pedido"
                  ? "Se o empregado não cumprir o aviso, a empresa pode descontar 30 dias."
                  : "Trabalhado: 30 dias de trabalho e os dias extras indenizados."
              }
              valor={avisoValido}
              onChange={setTipoAviso}
              opcoes={opcoesAviso}
            />
          )}
          {motivo === "acordo" && (
            <Nota>No acordo (art. 484-A), o aviso prévio indenizado e a multa do FGTS são pagos pela metade.</Nota>
          )}
          <CampoReais rotulo="Último salário bruto" ajuda="Com adicionais fixos, como insalubridade e periculosidade." valor={salario} onChange={setSalario} destaque />
          <CampoReais rotulo="Saldo do FGTS" ajuda="Valor no extrato do FGTS, base da multa rescisória." valor={saldoFgts} onChange={setSaldoFgts} />
          <CampoDependentes valor={dependentes} onChange={setDependentes} />
          <Opcoes
            rotulo="Férias vencidas não tiradas"
            ajuda="Períodos de 12 meses completos ainda sem férias. Em dobro, se passou o prazo de concessão."
            valor={vencidas}
            onChange={setVencidas}
            opcoes={[
              { valor: "nenhuma", rotulo: "Nenhuma" },
              { valor: "simples", rotulo: "1 período" },
              { valor: "dobro", rotulo: "1 em dobro" },
              { valor: "ambas", rotulo: "1 + 1 em dobro" },
            ]}
          />
          {m.proporcionais && (
            <CampoNumero
              rotulo="Faltas injustificadas no período atual"
              ajuda="Reduzem as férias proporcionais (art. 130 da CLT)."
              valor={faltas}
              onChange={(v) => setFaltas(Math.floor(v))}
              max={60}
              sufixo="faltas"
            />
          )}
          <CampoReais rotulo="1ª parcela do 13º já paga" ajuda="Desconta do 13º proporcional. Em dezembro, a 1ª parcela já costuma ter sido paga até 30/11." valor={adiantamento13} onChange={setAdiantamento13} />
          {motivo === "antecipadaEmpregado" && (
            <Chave
              rotulo="Descontar a indenização do art. 480"
              ajuda="A empresa pode cobrar os prejuízos, até a metade dos dias que faltavam."
              ligado={art480}
              onChange={setArt480}
            />
          )}
          <CampoReais rotulo="Outros descontos" ajuda="Vales, faltas do mês, empréstimo consignado etc." valor={outros} onChange={setOutros} />
        </div>
      </Cartao>

      <Cartao titulo="Termo de rescisão" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Valor líquido a receber"
          valor={r?.liquido ?? 0}
          apoio={
            r
              ? `Pagar até ${formatarData(r.prazo)} · ${m.rotulo.toLowerCase()}`
              : dAdmissao && dAviso && dAviso < dAdmissao
                ? "A data de saída é anterior à admissão"
                : "Informe as datas e o salário para calcular"
          }
        />

        {r && (
          <>
            <dl className="mt-3">
              {r.proventos.map((v) => (
                <Linha key={v.rotulo} rotulo={v.rotulo} detalhe={v.detalhe} valor={v.valor} tipo="provento" />
              ))}
              <Linha rotulo="Total de proventos" valor={r.totalProventos} tipo="provento" />
              {r.descontos.map((v) => (
                <Linha key={v.rotulo} rotulo={v.rotulo} detalhe={v.detalhe} valor={v.valor} tipo="desconto" />
              ))}
              <Linha rotulo="Total de descontos" valor={r.totalDescontos} tipo="desconto" />
            </dl>

            <Quadro titulo="FGTS">
              <Linha rotulo="Saldo informado" valor={lerValor(saldoFgts)} />
              <Linha rotulo="Depósito do mês da rescisão" detalhe="8% sobre saldo de salário, aviso e 13º" valor={r.fgtsRescisorio} />
              {m.multaFgts > 0 && (
                <Linha rotulo={`Multa de ${porcento(m.multaFgts)}`} detalhe={`Sobre ${formatarReais(r.baseMulta)} · paga pela empresa`} valor={r.multaFgts} tipo="provento" />
              )}
            </Quadro>

            <Quadro titulo="Datas">
              <dl className="flex flex-col gap-2 py-2 text-[14px]">
                {r.tipoAviso && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-grafite">Aviso prévio devido</dt>
                    <dd className="font-semibold text-noite">
                      {r.aviso.dias} dias ({r.aviso.anos} {r.aviso.anos === 1 ? "ano completo" : "anos completos"})
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <dt className="text-grafite">Último dia de trabalho</dt>
                  <dd className="font-semibold text-noite">{formatarData(r.saida)}</dd>
                </div>
                {r.projecao.getTime() !== r.saida.getTime() && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-grafite">Fim do contrato com a projeção do aviso</dt>
                    <dd className="font-semibold text-noite">{formatarData(r.projecao)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <dt className="text-grafite">Prazo para pagar a rescisão</dt>
                  <dd className="font-semibold text-noite">
                    {formatarData(r.prazo)} ({diaDaSemana(r.prazo)})
                  </dd>
                </div>
              </dl>
            </Quadro>

            <Nota>
              <b className="text-noite">Direitos:</b> {m.saqueFgts}. {m.seguro ? "Tem direito a pedir o seguro-desemprego, se cumprir a carência." : "Sem seguro-desemprego."}
              {" "}O atraso no pagamento gera multa de um salário ao empregado (art. 477, § 8º).
            </Nota>

            <ComoCalculado>
              <p>
                <b className="text-noite">Aviso prévio:</b> 30 dias mais 3 por ano completo de empresa, até 90 (Lei 12.506/2011). O aviso
                indenizado conta como tempo de serviço e gera mais avos de 13º e férias.
              </p>
              <p>
                <b className="text-noite">Avos:</b> cada mês com 15 dias ou mais de trabalho vale 1/12 de 13º e de férias. O 13º conta os meses
                do ano; as férias contam desde o último aniversário da admissão.
              </p>
              <p>
                <b className="text-noite">Impostos:</b> saldo de salário e 13º têm INSS e IR, calculados separados. Aviso indenizado, férias
                indenizadas e o 1/3 não têm INSS nem IR. O IR do saldo considera{" "}
                {r.irSaldo.usouSimplificado ? "o desconto simplificado" : "as deduções legais"}
                {r.irSaldo.reducao > 0 || r.ir13.reducao > 0 ? " e a redução da Lei 15.270/2025" : ""}.
              </p>
              {r.completouNaProjecao && (
                <p>
                  <b className="text-noite">Período completado no aviso:</b> a projeção do aviso fechou mais um período aquisitivo, que entra
                  como férias vencidas.
                </p>
              )}
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
