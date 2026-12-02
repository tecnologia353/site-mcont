/**
 * Cálculo da jornada diurna e noturna (CLT, art. 73, e Súmula 60, II, do TST).
 * Portado de github.com/tecnologia353/calculadorajornada mantendo a mesma fórmula.
 * Os tempos são frações de dia (1 = 24 h), como na planilha de origem.
 */

export const DIAS = [
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
  "Domingo",
] as const;

export type Marcacoes = {
  /** Súmula 60 do TST: depois da meia-noite, tudo conta como noturno (inclusive após as 5h). */
  prorroga: boolean;
  entrada: string;
  saidaRef: string;
  retornoRef: string;
  saida: string;
};

export type ResultadoDia = { diurnas: number; noturnas: number; total: number; preenchido: boolean };

/** Fator da hora noturna reduzida de 52min30s (60 / 52,5). */
export const FATOR_NOTURNO = 1.142857;
/** Total do mês = total da semana × 5, como na calculadora original. */
export const SEMANAS_NO_MES = 5;

const H22 = 22 / 24;
const H5 = 5 / 24;

export const diaVazio = (): Marcacoes => ({ prorroga: false, entrada: "", saidaRef: "", retornoRef: "", saida: "" });

/** "HH:MM" em fração de dia; horários antes das 6h contam como madrugada do dia seguinte (+24 h). */
function paraDia(v: string) {
  const [h, m] = v.split(":").map(Number);
  return ((h < 6 ? h + 24 : h) + m / 60) / 24;
}

/** Tempo noturno de relógio dentro do período [ini, fim]. */
function noturno(ini: number, fim: number, prorroga: boolean) {
  const ate24 = Math.max(Math.min(1, fim) - Math.max(H22, ini), 0);
  const madrugada = prorroga
    ? Math.max(fim - Math.max(1, ini), 0)
    : Math.max(Math.min(1 + H5, fim) - Math.max(1, ini), 0);
  return ate24 + madrugada;
}

export function calcularDia(d: Marcacoes): ResultadoDia {
  // Só calcula com entrada e saída. Sem intervalo, as duas marcações de refeição valem a mesma hora.
  if (!d.entrada || !d.saida) return { diurnas: 0, noturnas: 0, total: 0, preenchido: false };
  const saidaRef = d.saidaRef || d.retornoRef || d.entrada;
  const retornoRef = d.retornoRef || saidaRef;

  const R = paraDia(d.entrada);
  const S = paraDia(saidaRef);
  const T = paraDia(retornoRef);
  const U = paraDia(d.saida);
  // Se uma marcação for menor que a anterior, virou o dia.
  const V = S < R ? S + 1 : S;
  const W = T < V ? T + 1 : T;
  const X = U < W ? U + 1 : U;

  const noturnoRelogio = noturno(R, V, d.prorroga) + noturno(W, X, d.prorroga);
  const diurnas = V - R + (X - W) - noturnoRelogio;
  const noturnas = noturnoRelogio * FATOR_NOTURNO;
  return { diurnas, noturnas, total: diurnas + noturnas, preenchido: true };
}

export function calcularSemana(dias: Marcacoes[]) {
  const porDia = dias.map(calcularDia);
  const soma = (k: "diurnas" | "noturnas" | "total") => porDia.reduce((s, r) => s + r[k], 0);
  const semana = soma("total");
  return {
    porDia,
    diurnas: soma("diurnas"),
    noturnas: soma("noturnas"),
    semana,
    mes: semana * SEMANAS_NO_MES,
  };
}

/** Formato [h]:mm:ss, arredondado ao segundo. */
export function formatar(dias: number) {
  const neg = dias < 0;
  let s = Math.round(Math.abs(dias) * 86400);
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  s -= m * 60;
  return `${neg ? "-" : ""}${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
