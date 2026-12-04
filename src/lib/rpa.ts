/**
 * RPA: pagamento a autônomo (contribuinte individual) por empresa.
 * INSS de 11% retido até o teto; transportadores têm base reduzida (Decreto 3.048/99,
 * art. 201, § 4º; RIR/2018, art. 39, II e III) e SEST/SENAT de 2,5%.
 */
import { TABELAS, arredondar, calcularIrrf } from "./folha";

export const PERFIS_RPA = {
  padrao: { rotulo: "Padrão", baseInss: 1, baseIr: 1, sestSenat: false },
  cargas: { rotulo: "Frete de cargas", baseInss: 0.2, baseIr: 0.1, sestSenat: true },
  passageiros: { rotulo: "Transporte de passageiros", baseInss: 0.2, baseIr: 0.6, sestSenat: true },
} as const;

export type PerfilRpa = keyof typeof PERFIS_RPA;

/** SEST (1,5%) + SENAT (1,0%) sobre a base do INSS do transportador. */
export const ALIQUOTA_SEST_SENAT = 0.025;

export type EntradaRpa = {
  bruto: number;
  perfil: PerfilRpa;
  dependentes: number;
  /** Alíquota do ISS retido, em fração (0,05 = 5%). */
  iss: number;
  /** Empresa no Simples (anexos I, II, III ou V): sem os 20% patronais. */
  simples: boolean;
};

export function calcularRpa(e: EntradaRpa) {
  const p = PERFIS_RPA[e.perfil];
  const baseInss = arredondar(e.bruto * p.baseInss);
  const inss = arredondar(Math.min(baseInss, TABELAS.tetoInss) * TABELAS.inssContribuinteIndividual);
  const sestSenat = p.sestSenat ? arredondar(baseInss * ALIQUOTA_SEST_SENAT) : 0;
  const baseIr = arredondar(e.bruto * p.baseIr);
  const irrf = calcularIrrf({ rendimento: baseIr, inss, dependentes: e.dependentes });
  const iss = arredondar(e.bruto * e.iss);
  const descontos = arredondar(inss + sestSenat + irrf.imposto + iss);
  const patronal = e.simples ? 0 : arredondar(baseInss * TABELAS.cppPatronal);
  return {
    perfil: p,
    baseInss,
    inssNoTeto: baseInss >= TABELAS.tetoInss,
    inss,
    sestSenat,
    baseIr,
    irrf,
    iss,
    descontos,
    liquido: arredondar(Math.max(0, e.bruto - descontos)),
    patronal,
    custoEmpresa: arredondar(e.bruto + patronal),
  };
}

/** Cálculo reverso: o valor bruto que resulta no líquido desejado (busca binária ao centavo). */
export function brutoParaLiquido(liquido: number, e: Omit<EntradaRpa, "bruto">) {
  if (liquido <= 0) return 0;
  let baixo = liquido;
  let alto = liquido * 3 + 10000;
  for (let i = 0; i < 80 && alto - baixo > 0.001; i++) {
    const meio = (baixo + alto) / 2;
    if (calcularRpa({ ...e, bruto: meio }).liquido < liquido) baixo = meio;
    else alto = meio;
  }
  // Sobe centavo a centavo até alcançar o líquido (o arredondamento pode deixar 1 centavo abaixo).
  let bruto = Math.ceil(alto * 100) / 100;
  while (calcularRpa({ ...e, bruto }).liquido < liquido) bruto = arredondar(bruto + 0.01);
  return bruto;
}
