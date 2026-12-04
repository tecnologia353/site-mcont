/**
 * Horas extras e adicional noturno (CLT, arts. 59 e 73; CF, art. 7º, XVI),
 * com reflexo no descanso semanal remunerado (Lei 605/49 e Súmula 172 do TST).
 */
import { arredondar } from "./folha";

/** Hora noturna reduzida: 52 minutos e 30 segundos. */
export const FATOR_HORA_NOTURNA = 60 / 52.5;

export type EntradaHorasExtras = {
  salario: number;
  /** Divisor mensal: 220 para 44 h semanais, 200 para 40 h, 180 para 36 h. */
  divisor: number;
  horasA: number;
  percentualA: number;
  horasB: number;
  percentualB: number;
  /** Horas trabalhadas entre 22h e 5h, no relógio. */
  horasNoturnas: number;
  adicionalNoturno: number;
  diasUteis: number;
  domingosFeriados: number;
};

export function calcularHorasExtras(e: EntradaHorasExtras) {
  const valorHora = e.divisor > 0 ? e.salario / e.divisor : 0;
  const valorA = arredondar(e.horasA * valorHora * (1 + e.percentualA));
  const valorB = arredondar(e.horasB * valorHora * (1 + e.percentualB));
  const horasNoturnasReduzidas = e.horasNoturnas * FATOR_HORA_NOTURNA;
  const noturno = arredondar(horasNoturnasReduzidas * valorHora * e.adicionalNoturno);
  const variaveis = arredondar(valorA + valorB + noturno);
  const dsr = e.diasUteis > 0 ? arredondar((variaveis / e.diasUteis) * e.domingosFeriados) : 0;
  return {
    valorHora: arredondar(valorHora),
    valorHoraA: arredondar(valorHora * (1 + e.percentualA)),
    valorHoraB: arredondar(valorHora * (1 + e.percentualB)),
    valorA,
    valorB,
    horasNoturnasReduzidas,
    noturno,
    variaveis,
    dsr,
    total: arredondar(variaveis + dsr),
  };
}
