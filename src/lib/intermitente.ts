import { TABELAS, arredondar, calcularInssEmpregado, calcularIrrf } from "./folha";

/**
 * Trabalho intermitente (CLT, art. 452-A). Ao fim de cada período de serviço o empregado recebe, na hora:
 * remuneração, DSR, adicionais, férias proporcionais com 1/3 e 13º proporcional.
 *
 * Encargos usados aqui:
 * - INSS e IRRF sobre remuneração + DSR + adicionais. O 13º tem INSS e IRRF calculados à parte.
 * - Férias + 1/3 pagas a cada convocação: sem INSS (Solução de Consulta Cosit 17/2019, só as férias
 *   usufruídas são remuneratórias), sem IRRF e sem FGTS, como férias indenizadas.
 * - FGTS de 8% sobre remuneração, DSR, adicionais e 13º, depositado pela empresa.
 */

/** Hora mínima: salário mínimo ÷ 220 horas. Diária mínima: salário mínimo ÷ 30. */
export const MINIMOS = {
  hora: TABELAS.salarioMinimo / 220,
  dia: TABELAS.salarioMinimo / 30,
};

export const ALIQUOTA_FGTS = 0.08;
/** Alíquota do empregado para completar a contribuição até o salário mínimo (EC 103/2019, art. 29). */
export const ALIQUOTA_COMPLEMENTO = 0.075;

export type EntradaIntermitente = {
  forma: "hora" | "dia";
  valorUnitario: number;
  quantidade: number;
  /** Adicional noturno, horas extras, insalubridade etc., já em reais. */
  adicionais: number;
  dsr: boolean;
  diasUteis: number;
  domingosFeriados: number;
  dependentes: number;
};

export function calcularIntermitente(e: EntradaIntermitente) {
  const remuneracao = arredondar(e.valorUnitario * e.quantidade);
  const variaveis = remuneracao + e.adicionais;
  const dsr = e.dsr && e.diasUteis > 0 ? arredondar((variaveis / e.diasUteis) * e.domingosFeriados) : 0;
  const baseMensal = arredondar(variaveis + dsr);

  const ferias = arredondar(baseMensal / 12);
  const tercoFerias = arredondar(ferias / 3);
  const decimo = arredondar(baseMensal / 12);

  const inss = calcularInssEmpregado(baseMensal);
  const ir = calcularIrrf({ rendimento: baseMensal, inss: inss.total, dependentes: e.dependentes });
  const inss13 = calcularInssEmpregado(decimo);
  const ir13 = calcularIrrf({ rendimento: decimo, inss: inss13.total, dependentes: e.dependentes });

  const proventos = [
    { rotulo: "Remuneração", detalhe: `${e.quantidade.toLocaleString("pt-BR")} ${e.forma === "hora" ? "horas" : "dias"}`, valor: remuneracao },
    ...(e.adicionais > 0 ? [{ rotulo: "Adicionais", detalhe: "Noturno, horas extras, insalubridade etc.", valor: arredondar(e.adicionais) }] : []),
    ...(dsr > 0 ? [{ rotulo: "DSR", detalhe: `${e.domingosFeriados} domingos e feriados ÷ ${e.diasUteis} dias úteis`, valor: dsr }] : []),
    { rotulo: "Férias proporcionais", detalhe: "1/12 do período", valor: ferias },
    { rotulo: "1/3 de férias", detalhe: "Terço constitucional", valor: tercoFerias },
    { rotulo: "13º proporcional", detalhe: "1/12 do período", valor: decimo },
  ];
  const descontos = [
    { rotulo: "INSS", detalhe: "Sobre remuneração, adicionais e DSR", valor: inss.total },
    ...(inss13.total > 0 ? [{ rotulo: "INSS sobre o 13º", detalhe: "Calculado à parte", valor: inss13.total }] : []),
    ...(ir.imposto > 0 ? [{ rotulo: "IRRF", detalhe: "Sobre remuneração, adicionais e DSR", valor: ir.imposto }] : []),
    ...(ir13.imposto > 0 ? [{ rotulo: "IRRF sobre o 13º", detalhe: "Tributação exclusiva", valor: ir13.imposto }] : []),
  ];

  const totalProventos = arredondar(proventos.reduce((s, p) => s + p.valor, 0));
  const totalDescontos = arredondar(descontos.reduce((s, d) => s + d.valor, 0));
  const fgts = arredondar((baseMensal + decimo) * ALIQUOTA_FGTS);

  // Abaixo do salário mínimo no mês, o período só conta para a aposentadoria se o empregado completar o INSS.
  const faltaMinimo = Math.max(0, TABELAS.salarioMinimo - baseMensal);
  const complemento = arredondar(faltaMinimo * ALIQUOTA_COMPLEMENTO);

  return {
    remuneracao,
    dsr,
    baseMensal,
    ferias,
    tercoFerias,
    decimo,
    inss,
    ir,
    inss13,
    ir13,
    proventos,
    descontos,
    totalProventos,
    totalDescontos,
    liquido: arredondar(totalProventos - totalDescontos),
    fgts,
    custoEmpresa: arredondar(totalProventos + fgts),
    abaixoDoMinimo: faltaMinimo > 0,
    complemento,
    valorAbaixoDoMinimo: e.valorUnitario < (e.forma === "hora" ? MINIMOS.hora : MINIMOS.dia) - 0.005,
  };
}
