"use client";

import { useMemo, useState } from "react";
import { DIAS, calcularSemana, diaVazio, formatar, type Marcacoes } from "@/lib/jornada";

const campos = [
  { chave: "entrada", rotulo: "Entrada" },
  { chave: "saidaRef", rotulo: "Saída refeição" },
  { chave: "retornoRef", rotulo: "Retorno refeição" },
  { chave: "saida", rotulo: "Saída" },
] as const;

/** Colunas da grade no desktop: dia, prorroga, 4 marcações e 3 resultados. */
const grade = "lg:grid lg:grid-cols-[minmax(130px,1.15fr)_96px_repeat(4,minmax(104px,1fr))_repeat(3,minmax(84px,.8fr))] lg:items-center lg:gap-3";

const iniciais = () => DIAS.map(diaVazio);

export function CalculadoraJornada() {
  const [dias, setDias] = useState<Marcacoes[]>(iniciais);
  const r = useMemo(() => calcularSemana(dias), [dias]);

  const alterar = (i: number, parcial: Partial<Marcacoes>) =>
    setDias((atual) => atual.map((d, j) => (j === i ? { ...d, ...parcial } : d)));

  const repetirSegunda = () => setDias((atual) => atual.map((d, j) => (j > 0 && j < 5 ? { ...atual[0] } : d)));

  const resumo = [
    { rotulo: "Total na semana", valor: r.semana, apoio: "soma dos 7 dias" },
    { rotulo: "Total no mês", valor: r.mes, apoio: "semana × 5" },
    { rotulo: "Diurnas na semana", valor: r.diurnas, apoio: "das 5h às 22h" },
    { rotulo: "Noturnas na semana", valor: r.noturnas, apoio: "já com hora reduzida", noturno: true },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* resumo */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4" aria-live="polite">
        {resumo.map((c, i) => (
          <div
            key={c.rotulo}
            className={`rounded-card p-[18px] sm:p-5 ${i === 0 ? "bg-marinho text-white" : "bg-white shadow-[inset_0_0_0_1px_var(--color-borda)]"}`}
          >
            <span className={`text-[13px] ${i === 0 ? "text-azul-claro" : "text-grafite"}`}>{c.rotulo}</span>
            <strong
              className={`mt-1 block font-marca text-[clamp(22px,2.6vw,30px)] font-extrabold leading-tight tabular-nums ${i === 0 ? "text-white" : c.noturno ? "text-azul" : "text-noite"}`}
            >
              {formatar(c.valor)}
            </strong>
            <span className={`text-[12px] ${i === 0 ? "text-texto-claro" : "text-grafite/80"}`}>{c.apoio}</span>
          </div>
        ))}
      </div>

      {/* jornada da semana */}
      <div className="overflow-hidden rounded-card bg-white shadow-[inset_0_0_0_1px_var(--color-borda),var(--shadow-suave)] print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borda px-5 py-4 print:hidden">
          <span className="rotulo">Jornada da semana</span>
          <div className="flex flex-wrap gap-2">
            <BotaoAcao onClick={repetirSegunda}>Repetir segunda nos dias úteis</BotaoAcao>
            <BotaoAcao onClick={() => setDias(iniciais())}>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2v3.5H6" />
              </svg>
              Limpar
            </BotaoAcao>
            <BotaoAcao onClick={() => window.print()} primario>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 1h8v4H4zM2 6h12a1 1 0 0 1 1 1v5h-3v3H4v-3H1V7a1 1 0 0 1 1-1zm3 4v4h6v-4z" />
              </svg>
              Imprimir
            </BotaoAcao>
          </div>
        </div>

        {/* cabeçalho das colunas (só no desktop) */}
        <div
          aria-hidden="true"
          className={`hidden border-b border-borda bg-fundo px-5 py-3 text-center text-[10.5px] font-bold uppercase leading-tight tracking-[0.12em] text-grafite ${grade}`}
        >
          <span className="text-left">Dia</span>
          <span>
            Prorroga após 5h
            <small className="mt-0.5 block text-[10px] font-medium normal-case tracking-normal text-grafite/80">Súmula 60 TST</small>
          </span>
          {campos.map((c) => (
            <span key={c.chave}>{c.rotulo}</span>
          ))}
          <span>Diurnas</span>
          <span className="text-azul-texto">Noturnas</span>
          <span>Total</span>
        </div>

        <ul>
          {DIAS.map((nome, i) => {
            const d = dias[i];
            const res = r.porDia[i];
            const fds = i >= 5;
            return (
              <li
                key={nome}
                className={`border-b border-borda px-5 py-4 transition-colors last:border-b-0 hover:bg-fundo/70 lg:py-2.5 ${grade}`}
              >
                <div className="flex items-center justify-between gap-3 lg:contents">
                  <span className={`whitespace-nowrap font-semibold ${fds ? "text-grafite" : "text-noite"}`}>{nome}</span>
                  <Prorroga ligado={d.prorroga} dia={nome} onChange={(v) => alterar(i, { prorroga: v })} />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:contents">
                  {campos.map((c) => (
                    <label key={c.chave} className="flex flex-col gap-1 lg:block">
                      <span className="text-[11px] font-semibold text-grafite lg:sr-only">
                        {c.rotulo}
                        <span className="sr-only"> de {nome}</span>
                      </span>
                      <input
                        type="time"
                        value={d[c.chave]}
                        onChange={(e) => alterar(i, { [c.chave]: e.target.value })}
                        className="h-11 w-full min-w-0 rounded-item border border-borda bg-fundo px-2.5 text-center font-medium tabular-nums text-noite transition-[border-color,box-shadow] focus:border-marinho focus:shadow-[0_0_0_3px_rgba(0,48,100,.15)] focus:outline-none print:border-0 print:bg-transparent"
                      />
                    </label>
                  ))}
                </div>

                <dl className="mt-3 grid grid-cols-3 gap-2 rounded-item bg-fundo px-3 py-2.5 text-center lg:contents">
                  <Saida rotulo="Diurnas" valor={formatar(res.diurnas)} vazio={!res.preenchido} />
                  <Saida rotulo="Noturnas" valor={formatar(res.noturnas)} vazio={!res.preenchido} noturno />
                  <Saida rotulo="Total" valor={formatar(res.total)} vazio={!res.preenchido} total />
                </dl>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-1.5 border-t border-borda bg-fundo px-5 py-4 text-[14px] sm:items-end">
          <p className="flex justify-between gap-4 text-grafite sm:justify-end">
            Total de horas trabalhadas na semana
            <b className="min-w-[84px] text-right font-marca font-extrabold tabular-nums text-noite">{formatar(r.semana)}</b>
          </p>
          <p className="flex justify-between gap-4 text-grafite sm:justify-end">
            Total de horas trabalhadas no mês (semana × 5)
            <b className="min-w-[84px] text-right font-marca font-extrabold tabular-nums text-noite">{formatar(r.mes)}</b>
          </p>
        </div>
      </div>
    </div>
  );
}

function BotaoAcao({ children, onClick, primario }: { children: React.ReactNode; onClick: () => void; primario?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13px] font-bold transition-colors duration-300 ${primario ? "bg-marinho text-white hover:bg-noite" : "bg-nevoa text-noite hover:bg-[#dbe3ec]"}`}
    >
      {children}
    </button>
  );
}

function Prorroga({ ligado, dia, onChange }: { ligado: boolean; dia: string; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={`Prorroga após 5h (Súmula 60 TST) em ${dia}`}
      onClick={() => onChange(!ligado)}
      className="inline-flex items-center gap-2 justify-self-center text-[12px] font-semibold text-grafite"
    >
      <span className="whitespace-nowrap lg:hidden">Prorroga<span className="hidden sm:inline"> após 5h</span></span>
      <span
        className={`relative h-6 w-[42px] flex-none rounded-full transition-colors duration-300 ${ligado ? "bg-marinho" : "bg-borda"}`}
      >
        <span
          className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-[left] duration-300 ease-mcont ${ligado ? "left-[21px]" : "left-[3px]"}`}
        />
      </span>
      <span className="w-[26px] text-left text-noite">{ligado ? "Sim" : "Não"}</span>
    </button>
  );
}

function Saida({ rotulo, valor, vazio, noturno, total }: { rotulo: string; valor: string; vazio: boolean; noturno?: boolean; total?: boolean }) {
  const cor = vazio ? "text-grafite/50" : noturno ? "text-azul" : total ? "text-noite" : "text-grafite";
  return (
    <div className="flex flex-col lg:block lg:text-center">
      <dt className="text-[11px] font-semibold text-grafite lg:sr-only">{rotulo}</dt>
      <dd className={`font-marca text-[15px] tabular-nums ${total ? "font-extrabold" : "font-bold"} ${cor}`}>{valor}</dd>
    </div>
  );
}
