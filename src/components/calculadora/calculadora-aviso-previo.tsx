"use client";

import { useMemo, useState } from "react";
import { AVISO, diaDaSemana, formatarData, lerData, simularAviso } from "@/lib/rescisao";
import { BotaoImprimir, CampoData, CampoSelecao, Cartao, ComoCalculado, Nota, Opcoes } from "./campos";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function LinhaData({ rotulo, detalhe, data }: { rotulo: string; detalhe?: string; data: Date }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-borda py-3 last:border-b-0">
      <dt className="flex flex-col">
        <span className="text-[14.5px] font-semibold text-noite">{rotulo}</span>
        {detalhe && <span className="text-[12.5px] text-grafite">{detalhe}</span>}
      </dt>
      <dd className="flex flex-col items-end">
        <span className="font-marca text-[15px] font-bold tabular-nums text-noite">{formatarData(data)}</span>
        <span className="text-[12px] text-grafite">{diaDaSemana(data)}</span>
      </dd>
    </div>
  );
}

export function CalculadoraAvisoPrevio() {
  const [admissao, setAdmissao] = useState("");
  const [dataAviso, setDataAviso] = useState("");
  const [tipo, setTipo] = useState<"trabalhado" | "indenizado">("trabalhado");
  const [reducao, setReducao] = useState<"horas" | "dias">("horas");
  const [mesDataBase, setMesDataBase] = useState("");

  const dAdmissao = lerData(admissao);
  const dAviso = lerData(dataAviso);
  const valido = dAdmissao && dAviso && dAviso >= dAdmissao;

  const r = useMemo(
    () =>
      valido && dAdmissao && dAviso
        ? simularAviso({ admissao: dAdmissao, dataAviso: dAviso, tipo, reducao, mesDataBase: mesDataBase === "" ? null : Number(mesDataBase) })
        : null,
    [valido, dAdmissao, dAviso, tipo, reducao, mesDataBase],
  );

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do aviso">
        <div className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoData rotulo="Data de admissão" valor={admissao} onChange={setAdmissao} />
            <CampoData rotulo="Data do aviso" ajuda="Dia em que a dispensa foi comunicada." valor={dataAviso} onChange={setDataAviso} />
          </div>
          <Opcoes
            rotulo="Tipo de aviso"
            valor={tipo}
            onChange={setTipo}
            opcoes={[
              { valor: "trabalhado", rotulo: "Trabalhado" },
              { valor: "indenizado", rotulo: "Indenizado" },
            ]}
          />
          {tipo === "trabalhado" && (
            <Opcoes
              rotulo="Redução da jornada (art. 488)"
              ajuda="O empregado escolhe: sair 2 horas mais cedo todo dia ou parar 7 dias antes."
              valor={reducao}
              onChange={setReducao}
              opcoes={[
                { valor: "horas", rotulo: "2 horas por dia" },
                { valor: "dias", rotulo: "7 dias corridos" },
              ]}
            />
          )}
          <CampoSelecao
            rotulo="Data-base da categoria"
            ajuda="Mês do reajuste da convenção coletiva. Opcional."
            valor={mesDataBase}
            onChange={setMesDataBase}
            opcoes={[{ valor: "", rotulo: "Não informar" }, ...MESES.map((nome, i) => ({ valor: String(i), rotulo: `1º de ${nome}` }))]}
          />
        </div>
      </Cartao>

      <Cartao titulo="Linha do tempo" acao={<BotaoImprimir />}>
        <div className="rounded-card bg-marinho p-5 text-white" aria-live="polite">
          <span className="text-[13px] text-azul-claro">Dias de aviso prévio</span>
          <strong className="mt-1 block font-marca text-[clamp(30px,4vw,42px)] font-extrabold leading-tight tabular-nums">
            {r ? `${r.dias} dias` : "—"}
          </strong>
          <span className="text-[12.5px] text-texto-claro">
            {r
              ? `${r.anos} ${r.anos === 1 ? "ano completo" : "anos completos"} de empresa · ${r.trabalhados} trabalhados e ${r.indenizados} indenizados`
              : dAdmissao && dAviso
                ? "A data do aviso é anterior à admissão"
                : "Informe as datas para simular"}
          </span>
        </div>

        {r && (
          <>
            <dl className="mt-3">
              <LinhaData rotulo="Comunicação do aviso" detalhe="A contagem começa no dia seguinte" data={dAviso!} />
              {tipo === "trabalhado" && (
                <LinhaData
                  rotulo="Último dia trabalhado"
                  detalhe={reducao === "dias" ? `Com a folga de ${AVISO.reducaoDias} dias no fim` : "Com 2 horas a menos por dia"}
                  data={r.ultimoDiaTrabalhado}
                />
              )}
              <LinhaData rotulo={tipo === "trabalhado" ? "Fim dos 30 dias trabalhados" : "Afastamento do empregado"} data={r.fimTrabalho} />
              <LinhaData rotulo="Fim do contrato (projeção)" detalhe="Data de saída anotada na carteira (OJ 82 do TST)" data={r.projecao} />
              <LinhaData rotulo="Prazo para pagar a rescisão" detalhe="10 dias corridos, antecipado se cair no fim de semana" data={r.prazoPagamento} />
            </dl>

            {r.dataBase && (
              <Nota tom={r.dataBase.situacao === "indenizacao" ? "alerta" : "neutro"}>
                <b className="text-noite">Data-base em {formatarData(r.dataBase.data)}:</b>{" "}
                {r.dataBase.situacao === "indenizacao"
                  ? "o contrato termina nos 30 dias antes do reajuste. A empresa deve pagar uma indenização adicional de um salário (Lei 7.238/84, art. 9º)."
                  : r.dataBase.situacao === "reajuste"
                    ? "com a projeção do aviso, o contrato termina depois do reajuste. As verbas devem ser pagas com o salário reajustado (Súmula 314 do TST)."
                    : "o contrato termina antes dos 30 dias que antecedem o reajuste. Não há indenização adicional."}
              </Nota>
            )}

            <ComoCalculado>
              <p>
                <b className="text-noite">Proporcional:</b> {AVISO.base} dias mais {AVISO.porAno} por ano completo, até {AVISO.maximo} dias (Lei
                12.506/2011). Com {r.anos} {r.anos === 1 ? "ano" : "anos"}, são {r.dias} dias.
              </p>
              <p>
                <b className="text-noite">Trabalhado:</b> o empregado trabalha 30 dias e os dias da proporcionalidade são indenizados, como
                orienta o Ministério do Trabalho. Quem pede demissão cumpre sempre 30 dias.
              </p>
              <p>
                <b className="text-noite">Projeção:</b> o aviso, mesmo indenizado, conta como tempo de serviço. Ele adia o fim do contrato e
                aumenta os avos de 13º e férias.
              </p>
            </ComoCalculado>
          </>
        )}
      </Cartao>
    </div>
  );
}
