"use client";

import { useMemo, useState } from "react";
import { formatarReais, lerValor } from "@/lib/folha";
import { FATOR_HORA_NOTURNA, calcularHorasExtras } from "@/lib/horas-extras";
import { BotaoImprimir, CampoHoras, CampoNumero, CampoReais, Cartao, ComoCalculado, Destaque, Linha, Opcoes, formatarHoras, lerHoras } from "./campos";

const DIVISORES = [
  { valor: "220", rotulo: "44h · 220" },
  { valor: "200", rotulo: "40h · 200" },
  { valor: "180", rotulo: "36h · 180" },
] as const;

export function CalculadoraHorasExtras() {
  const [salario, setSalario] = useState("");
  const [divisor, setDivisor] = useState<(typeof DIVISORES)[number]["valor"]>("220");
  const [horasA, setHorasA] = useState("");
  const [percentualA, setPercentualA] = useState(50);
  const [horasB, setHorasB] = useState("");
  const [percentualB, setPercentualB] = useState(100);
  const [noturnas, setNoturnas] = useState("");
  const [adicional, setAdicional] = useState(20);
  const [diasUteis, setDiasUteis] = useState(25);
  const [domingos, setDomingos] = useState(5);

  const valorSalario = lerValor(salario);
  const hA = lerHoras(horasA);
  const hB = lerHoras(horasB);
  const hN = lerHoras(noturnas);
  const r = useMemo(
    () =>
      calcularHorasExtras({
        salario: valorSalario,
        divisor: Number(divisor),
        horasA: hA,
        percentualA: percentualA / 100,
        horasB: hB,
        percentualB: percentualB / 100,
        horasNoturnas: hN,
        adicionalNoturno: adicional / 100,
        diasUteis,
        domingosFeriados: domingos,
      }),
    [valorSalario, divisor, hA, percentualA, hB, percentualB, hN, adicional, diasUteis, domingos],
  );

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <Cartao titulo="Dados do mês">
        <div className="flex flex-col gap-5">
          <CampoReais rotulo="Salário bruto mensal" ajuda="Salário base, sem adicionais." valor={salario} onChange={setSalario} destaque />
          <Opcoes rotulo="Jornada semanal e divisor" ajuda="O divisor transforma o salário em valor da hora." valor={divisor} onChange={setDivisor} opcoes={DIVISORES} />
          <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
            <CampoHoras rotulo="Horas extras em dias úteis" ajuda="Total do mês, em hh:mm (ex.: 12:30)." valor={horasA} onChange={setHorasA} />
            <CampoNumero rotulo="Adicional" valor={percentualA} onChange={setPercentualA} min={50} max={200} sufixo="%" />
          </div>
          <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
            <CampoHoras rotulo="Horas em domingos e feriados" ajuda="Sem folga compensatória." valor={horasB} onChange={setHorasB} />
            <CampoNumero rotulo="Adicional" valor={percentualB} onChange={setPercentualB} min={50} max={200} sufixo="%" />
          </div>
          <div className="grid gap-5 sm:grid-cols-[1fr_120px]">
            <CampoHoras rotulo="Horas noturnas (relógio)" ajuda="Trabalhadas entre 22h e 5h, como marcadas no ponto." valor={noturnas} onChange={setNoturnas} />
            <CampoNumero rotulo="Adicional" valor={adicional} onChange={setAdicional} min={20} max={100} sufixo="%" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <CampoNumero rotulo="Dias úteis no mês" ajuda="De segunda a sábado, sem feriados." valor={diasUteis} onChange={(v) => setDiasUteis(Math.floor(v))} min={1} max={27} sufixo="dias" />
            <CampoNumero rotulo="Domingos e feriados" ajuda="Dias de descanso remunerado." valor={domingos} onChange={(v) => setDomingos(Math.floor(v))} max={15} sufixo="dias" />
          </div>
        </div>
      </Cartao>

      <Cartao titulo="Demonstrativo" acao={<BotaoImprimir />}>
        <Destaque
          rotulo="Total a receber além do salário"
          valor={r.total}
          apoio={valorSalario ? `Valor da hora normal: ${formatarReais(r.valorHora)}` : "Informe o salário para calcular"}
        />
        <dl className="mt-3">
          <Linha
            rotulo={`Horas extras ${percentualA}%`}
            detalhe={hA ? `${formatarHoras(hA)} × ${formatarReais(r.valorHoraA)}` : undefined}
            valor={r.valorA}
            tipo="provento"
          />
          <Linha
            rotulo={`Horas extras ${percentualB}%`}
            detalhe={hB ? `${formatarHoras(hB)} × ${formatarReais(r.valorHoraB)}` : undefined}
            valor={r.valorB}
            tipo="provento"
          />
          <Linha
            rotulo={`Adicional noturno ${adicional}%`}
            detalhe={hN ? `${formatarHoras(hN)} no relógio = ${formatarHoras(r.horasNoturnasReduzidas)} noturnas` : undefined}
            valor={r.noturno}
            tipo="provento"
          />
          <Linha rotulo="Reflexo no DSR" detalhe={r.variaveis ? `${domingos} domingos e feriados ÷ ${diasUteis} dias úteis` : undefined} valor={r.dsr} tipo="provento" />
          <Linha rotulo="Total" valor={r.total} tipo="provento" />
        </dl>

        {valorSalario > 0 && (
          <ComoCalculado>
            <p>
              <b className="text-noite">Valor da hora:</b> {formatarReais(valorSalario)} ÷ {divisor} = {formatarReais(r.valorHora)}.
            </p>
            <p>
              <b className="text-noite">Hora noturna reduzida:</b> cada hora noturna tem 52min30s (art. 73 da CLT). Por isso, as horas do
              relógio são multiplicadas por {FATOR_HORA_NOTURNA.toLocaleString("pt-BR", { maximumFractionDigits: 4 })}.
            </p>
            <p>
              <b className="text-noite">DSR:</b> soma das horas extras e do adicional noturno ({formatarReais(r.variaveis)}) ÷ dias úteis ×
              domingos e feriados = {formatarReais(r.dsr)}.
            </p>
            <p>
              <b className="text-noite">Descontos:</b> estes valores entram no salário do mês e têm INSS, IR e FGTS. Use a calculadora de
              salário líquido com o total para ver o valor final.
            </p>
          </ComoCalculado>
        )}
      </Cartao>
    </div>
  );
}
