/**
 * Custo mensal de um empregado CLT para a empresa: salário, encargos, provisões e benefícios.
 * Encargos patronais (Lei 8.212/91, art. 22): 20% de INSS, RAT x FAP e terceiros (Sistema S,
 * salário-educação, Incra). No Simples, os anexos I, II, III e V recolhem a CPP no DAS;
 * o anexo IV paga INSS patronal e RAT fora do DAS, mas não paga terceiros.
 */
import { TABELAS, arredondar, calcularSalarioLiquido } from "./folha";

export type RegimeCusto = "simples" | "simplesIV" | "normal";

export const REGIMES_CUSTO: Record<RegimeCusto, { rotulo: string; patronal: boolean; rat: boolean; terceiros: boolean }> = {
  simples: { rotulo: "Simples (I, II, III, V)", patronal: false, rat: false, terceiros: false },
  simplesIV: { rotulo: "Simples anexo IV", patronal: true, rat: true, terceiros: false },
  normal: { rotulo: "Presumido ou Real", patronal: true, rat: true, terceiros: true },
};

export type EntradaCusto = {
  salario: number;
  regime: RegimeCusto;
  /** RAT de 1%, 2% ou 3%, conforme o CNAE, em fração. */
  rat: number;
  fap: number;
  /** Terceiros em fração: 5,8% é o mais comum (comércio e serviços). */
  terceiros: number;
  valeTransporte: number;
  valeRefeicao: number;
  planoSaude: number;
  outrosBeneficios: number;
  provisoes: boolean;
  dependentes: number;
};

export function calcularCusto(e: EntradaCusto) {
  const r = REGIMES_CUSTO[e.regime];
  const ratAjustado = r.rat ? e.rat * e.fap : 0;
  const aliquotas = {
    fgts: TABELAS.fgts,
    patronal: r.patronal ? TABELAS.cppPatronal : 0,
    rat: ratAjustado,
    terceiros: r.terceiros ? e.terceiros : 0,
  };
  const aliquotaEncargos = aliquotas.fgts + aliquotas.patronal + aliquotas.rat + aliquotas.terceiros;

  const encargos = {
    fgts: arredondar(e.salario * aliquotas.fgts),
    patronal: arredondar(e.salario * aliquotas.patronal),
    rat: arredondar(e.salario * aliquotas.rat),
    terceiros: arredondar(e.salario * aliquotas.terceiros),
  };
  const totalEncargos = arredondar(encargos.fgts + encargos.patronal + encargos.rat + encargos.terceiros);

  // Provisões mensais: 1/12 de 13º, 1/12 de férias + 1/3, encargos sobre elas e a multa de 40% do FGTS.
  const decimo = e.provisoes ? arredondar(e.salario / 12) : 0;
  const ferias = e.provisoes ? arredondar((e.salario / 12) * (4 / 3)) : 0;
  const encargosProvisoes = e.provisoes ? arredondar((decimo + ferias) * aliquotaEncargos) : 0;
  const multaFgts = e.provisoes ? arredondar((encargos.fgts + (decimo + ferias) * aliquotas.fgts) * 0.4) : 0;
  const totalProvisoes = arredondar(decimo + ferias + encargosProvisoes + multaFgts);

  // Vale-transporte: a empresa paga o que passar de 6% do salário.
  const descontoVt = arredondar(Math.min(e.valeTransporte, e.salario * TABELAS.valeTransporte));
  const vtEmpresa = arredondar(e.valeTransporte - descontoVt);
  const totalBeneficios = arredondar(vtEmpresa + e.valeRefeicao + e.planoSaude + e.outrosBeneficios);

  const custoMensal = arredondar(e.salario + totalEncargos + totalProvisoes + totalBeneficios);

  const empregado = calcularSalarioLiquido({
    bruto: e.salario,
    dependentes: e.dependentes,
    pensao: 0,
    valeTransporte: false,
    outrosDescontos: descontoVt,
  });

  return {
    aliquotas,
    aliquotaEncargos,
    encargos,
    totalEncargos,
    decimo,
    ferias,
    encargosProvisoes,
    multaFgts,
    totalProvisoes,
    descontoVt,
    vtEmpresa,
    totalBeneficios,
    custoMensal,
    custoAnual: arredondar(custoMensal * 12),
    proporcao: e.salario ? custoMensal / e.salario : 0,
    liquidoEmpregado: empregado.liquido,
  };
}
