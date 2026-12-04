/**
 * Férias (CLT, arts. 129 a 145): dias de direito, abono pecuniário, 1/3 constitucional,
 * adiantamento do 13º e descontos de INSS e IRRF com as tabelas de folha.ts.
 */
import { arredondar, calcularInssEmpregado, calcularIrrf } from "./folha";

/** Art. 130 da CLT: dias de férias conforme as faltas injustificadas no período aquisitivo. */
export const FAIXAS_FALTAS = [
  { ate: 5, dias: 30 },
  { ate: 14, dias: 24 },
  { ate: 23, dias: 18 },
  { ate: 32, dias: 12 },
] as const;

export function diasDeDireito(faltas: number) {
  return FAIXAS_FALTAS.find((f) => faltas <= f.ate)?.dias ?? 0;
}

export type EntradaFerias = {
  salario: number;
  /** Média de horas extras, adicionais e comissões do período aquisitivo. */
  medias: number;
  dependentes: number;
  faltas: number;
  /** Dias de férias que o empregado vai gozar agora. */
  diasGozo: number;
  venderAbono: boolean;
  adiantar13: boolean;
};

export function calcularFerias(e: EntradaFerias) {
  const direito = diasDeDireito(e.faltas);
  /** Abono: até 1/3 do período de direito (art. 143). */
  const diasAbono = e.venderAbono ? Math.floor(direito / 3) : 0;
  const maxGozo = direito - diasAbono;
  const diasGozo = Math.min(Math.max(0, Math.floor(e.diasGozo)), maxGozo);

  const remuneracao = e.salario + e.medias;
  const diaria = remuneracao / 30;

  const ferias = arredondar(diaria * diasGozo);
  const terco = arredondar(ferias / 3);
  const abono = arredondar(diaria * diasAbono);
  const tercoAbono = arredondar(abono / 3);
  const adiantamento13 = e.adiantar13 ? arredondar(remuneracao / 2) : 0;

  // Abono e 1/3 do abono não têm INSS nem IR; o adiantamento do 13º também não.
  const tributavel = arredondar(ferias + terco);
  const inss = calcularInssEmpregado(tributavel);
  const irrf = calcularIrrf({ rendimento: tributavel, inss: inss.total, dependentes: e.dependentes });

  const proventos = arredondar(tributavel + abono + tercoAbono + adiantamento13);
  const descontos = arredondar(inss.total + irrf.imposto);
  return {
    direito,
    diasAbono,
    maxGozo,
    diasGozo,
    remuneracao,
    ferias,
    terco,
    abono,
    tercoAbono,
    adiantamento13,
    tributavel,
    inss,
    irrf,
    proventos,
    descontos,
    liquido: arredondar(Math.max(0, proventos - descontos)),
  };
}
