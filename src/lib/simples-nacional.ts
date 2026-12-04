/**
 * Simples Nacional: DAS mensal pelos anexos da LC 123/2006 (redação da LC 155/2016).
 *
 * Alíquota efetiva = (RBT12 × alíquota nominal − parcela a deduzir) ÷ RBT12.
 * Fator R (art. 18, § 5º-J e § 5º-M): folha de 12 meses ÷ RBT12; com 28% ou mais, as atividades
 * do anexo V são tributadas pelo anexo III.
 * ISS: percentual efetivo limitado a 5%; o excedente vai, proporcionalmente, para os tributos federais.
 * Acima do sublimite de R$ 3,6 milhões, ICMS e ISS saem do DAS e são pagos pelas regras normais.
 */
import { arredondar } from "./folha";

export const LIMITES = {
  sublimite: 3_600_000,
  limite: 4_800_000,
  /** Excesso de até 20% só produz efeitos no ano seguinte. */
  toleranciaExcesso: 0.2,
  fatorR: 0.28,
} as const;

export type Anexo = "I" | "II" | "III" | "IV" | "V";
export type Tributo = "IRPJ" | "CSLL" | "Cofins" | "PIS" | "CPP" | "IPI" | "ICMS" | "ISS";

type Faixa = { ate: number; aliquota: number; deduzir: number; reparticao: Partial<Record<Tributo, number>> };

const tetos = [180_000, 360_000, 720_000, 1_800_000, 3_600_000, 4_800_000];

function faixas(linhas: [number, number, Partial<Record<Tributo, number>>][]): Faixa[] {
  return linhas.map(([aliquota, deduzir, reparticao], i) => ({ ate: tetos[i], aliquota, deduzir, reparticao }));
}

/** Tabelas dos anexos: alíquota nominal, parcela a deduzir e repartição (em %) de cada faixa. */
export const ANEXOS: Record<Anexo, { nome: string; atividade: string; faixas: Faixa[] }> = {
  I: {
    nome: "Anexo I",
    atividade: "Comércio",
    faixas: faixas([
      [0.04, 0, { IRPJ: 5.5, CSLL: 3.5, Cofins: 12.74, PIS: 2.76, CPP: 41.5, ICMS: 34 }],
      [0.073, 5_940, { IRPJ: 5.5, CSLL: 3.5, Cofins: 12.74, PIS: 2.76, CPP: 41.5, ICMS: 34 }],
      [0.095, 13_860, { IRPJ: 5.5, CSLL: 3.5, Cofins: 12.74, PIS: 2.76, CPP: 42, ICMS: 33.5 }],
      [0.107, 22_500, { IRPJ: 5.5, CSLL: 3.5, Cofins: 12.74, PIS: 2.76, CPP: 42, ICMS: 33.5 }],
      [0.143, 87_300, { IRPJ: 5.5, CSLL: 3.5, Cofins: 12.74, PIS: 2.76, CPP: 42, ICMS: 33.5 }],
      [0.19, 378_000, { IRPJ: 13.5, CSLL: 10, Cofins: 28.27, PIS: 6.13, CPP: 42.1 }],
    ]),
  },
  II: {
    nome: "Anexo II",
    atividade: "Indústria",
    faixas: faixas([
      [0.045, 0, { IRPJ: 5.5, CSLL: 3.5, Cofins: 11.51, PIS: 2.49, CPP: 37.5, IPI: 7.5, ICMS: 32 }],
      [0.078, 5_940, { IRPJ: 5.5, CSLL: 3.5, Cofins: 11.51, PIS: 2.49, CPP: 37.5, IPI: 7.5, ICMS: 32 }],
      [0.1, 13_860, { IRPJ: 5.5, CSLL: 3.5, Cofins: 11.51, PIS: 2.49, CPP: 37.5, IPI: 7.5, ICMS: 32 }],
      [0.112, 22_500, { IRPJ: 5.5, CSLL: 3.5, Cofins: 11.51, PIS: 2.49, CPP: 37.5, IPI: 7.5, ICMS: 32 }],
      [0.147, 85_500, { IRPJ: 5.5, CSLL: 3.5, Cofins: 11.51, PIS: 2.49, CPP: 37.5, IPI: 7.5, ICMS: 32 }],
      [0.3, 720_000, { IRPJ: 8.5, CSLL: 7.5, Cofins: 20.96, PIS: 4.54, CPP: 23.5, IPI: 35 }],
    ]),
  },
  III: {
    nome: "Anexo III",
    atividade: "Serviços",
    faixas: faixas([
      [0.06, 0, { IRPJ: 4, CSLL: 3.5, Cofins: 12.82, PIS: 2.78, CPP: 43.4, ISS: 33.5 }],
      [0.112, 9_360, { IRPJ: 4, CSLL: 3.5, Cofins: 14.05, PIS: 3.05, CPP: 43.4, ISS: 32 }],
      [0.135, 17_640, { IRPJ: 4, CSLL: 3.5, Cofins: 13.64, PIS: 2.96, CPP: 43.4, ISS: 32.5 }],
      [0.16, 35_640, { IRPJ: 4, CSLL: 3.5, Cofins: 13.64, PIS: 2.96, CPP: 43.4, ISS: 32.5 }],
      [0.21, 125_640, { IRPJ: 4, CSLL: 3.5, Cofins: 12.82, PIS: 2.78, CPP: 43.4, ISS: 33.5 }],
      [0.33, 648_000, { IRPJ: 35, CSLL: 15, Cofins: 16.03, PIS: 3.47, CPP: 30.5 }],
    ]),
  },
  IV: {
    nome: "Anexo IV",
    atividade: "Serviços (CPP fora do DAS)",
    faixas: faixas([
      [0.045, 0, { IRPJ: 18.8, CSLL: 15.2, Cofins: 17.67, PIS: 3.83, ISS: 44.5 }],
      [0.09, 8_100, { IRPJ: 19.8, CSLL: 15.2, Cofins: 20.55, PIS: 4.45, ISS: 40 }],
      [0.102, 12_420, { IRPJ: 20.8, CSLL: 15.2, Cofins: 19.73, PIS: 4.27, ISS: 40 }],
      [0.14, 39_780, { IRPJ: 17.8, CSLL: 19.2, Cofins: 18.9, PIS: 4.1, ISS: 40 }],
      [0.22, 183_780, { IRPJ: 18.8, CSLL: 19.2, Cofins: 18.08, PIS: 3.92, ISS: 40 }],
      [0.33, 828_000, { IRPJ: 53.5, CSLL: 21.5, Cofins: 20.55, PIS: 4.45 }],
    ]),
  },
  V: {
    nome: "Anexo V",
    atividade: "Serviços intelectuais",
    faixas: faixas([
      [0.155, 0, { IRPJ: 25, CSLL: 15, Cofins: 14.1, PIS: 3.05, CPP: 28.85, ISS: 14 }],
      [0.18, 4_500, { IRPJ: 23, CSLL: 15, Cofins: 14.1, PIS: 3.05, CPP: 27.85, ISS: 17 }],
      [0.195, 9_900, { IRPJ: 24, CSLL: 15, Cofins: 14.92, PIS: 3.23, CPP: 23.85, ISS: 19 }],
      [0.205, 17_100, { IRPJ: 21, CSLL: 15, Cofins: 15.74, PIS: 3.41, CPP: 23.85, ISS: 21 }],
      [0.23, 62_100, { IRPJ: 23, CSLL: 12.5, Cofins: 14.1, PIS: 3.05, CPP: 23.85, ISS: 23.5 }],
      [0.305, 540_000, { IRPJ: 35, CSLL: 15.5, Cofins: 16.44, PIS: 3.56, CPP: 29.5 }],
    ]),
  },
};

export const TRIBUTOS: Tributo[] = ["IRPJ", "CSLL", "Cofins", "PIS", "CPP", "IPI", "ICMS", "ISS"];

/** Tipo de atividade escolhido na tela. "fatorR" é o serviço que fica no III ou no V conforme o Fator R. */
export type TipoAtividade = Anexo | "fatorR";

export const TIPOS_ATIVIDADE: Record<TipoAtividade, string> = {
  I: "Comércio (anexo I)",
  II: "Indústria (anexo II)",
  III: "Serviços do anexo III",
  IV: "Serviços do anexo IV",
  fatorR: "Serviços sujeitos ao Fator R (III ou V)",
  V: "Serviços do anexo V",
};

const ISS_MAXIMO = 0.05;

/** Alíquota efetiva e repartição de um anexo para um RBT12. */
export function aliquotaEfetiva(anexo: Anexo, rbt12: number) {
  const tabela = ANEXOS[anexo].faixas;
  const achado = tabela.findIndex((f) => rbt12 <= f.ate);
  // Acima de R$ 4,8 milhões a empresa sai do Simples; para a simulação, usa a 6ª faixa.
  const indice = achado === -1 ? tabela.length - 1 : achado;
  const faixa = tabela[indice];
  const numero = indice + 1;
  // No primeiro valor da 1ª faixa (RBT12 zero), a alíquota efetiva é a nominal.
  const efetiva = rbt12 > 0 ? Math.max(0, (rbt12 * faixa.aliquota - faixa.deduzir) / rbt12) : faixa.aliquota;

  // Repartição em fração da alíquota efetiva, com a trava de 5% do ISS.
  const parcelas: Partial<Record<Tributo, number>> = {};
  for (const [t, p] of Object.entries(faixa.reparticao) as [Tributo, number][]) parcelas[t] = (efetiva * p) / 100;
  let issTravado = false;
  if ((parcelas.ISS ?? 0) > ISS_MAXIMO) {
    const excesso = (parcelas.ISS ?? 0) - ISS_MAXIMO;
    parcelas.ISS = ISS_MAXIMO;
    const federais = (Object.keys(parcelas) as Tributo[]).filter((t) => t !== "ISS");
    const somaFederais = federais.reduce((s, t) => s + (parcelas[t] ?? 0), 0);
    for (const t of federais) parcelas[t] = (parcelas[t] ?? 0) + (excesso * (parcelas[t] ?? 0)) / somaFederais;
    issTravado = true;
  }
  return { anexo, faixa: numero, nominal: faixa.aliquota, deduzir: faixa.deduzir, efetiva, parcelas, issTravado };
}

export type Atividade = { tipo: TipoAtividade; receita: number };

export type EntradaSimples = {
  atividades: Atividade[];
  /** Receita bruta dos 12 meses anteriores ao mês de apuração. */
  rbt12: number;
  /** Folha de 12 meses para o Fator R: salários, pró-labore, FGTS e CPP. */
  folha12: number;
  /** Receita acumulada no ano-calendário, sem o mês atual (para os limites). */
  rba: number;
};

export function calcularSimples(e: EntradaSimples) {
  const fatorR = e.rbt12 > 0 ? e.folha12 / e.rbt12 : 0;
  const temFatorR = e.atividades.some((a) => a.tipo === "fatorR");
  const anexoFatorR: Anexo = fatorR >= LIMITES.fatorR ? "III" : "V";

  const linhas = e.atividades.map((a) => {
    const anexo: Anexo = a.tipo === "fatorR" ? anexoFatorR : a.tipo;
    const aliq = aliquotaEfetiva(anexo, e.rbt12);
    // Acima do sublimite, ICMS e ISS não entram no DAS (a tabela da 6ª faixa já não os tem).
    const valor = arredondar(a.receita * aliq.efetiva);
    return { ...a, anexo, aliq, valor };
  });

  const porTributo = Object.fromEntries(TRIBUTOS.map((t) => [t, 0])) as Record<Tributo, number>;
  for (const l of linhas) {
    for (const [t, p] of Object.entries(l.aliq.parcelas) as [Tributo, number][]) porTributo[t] += l.receita * p;
  }
  for (const t of TRIBUTOS) porTributo[t] = arredondar(porTributo[t]);

  const receita = arredondar(e.atividades.reduce((s, a) => s + a.receita, 0));
  const das = arredondar(linhas.reduce((s, l) => s + l.valor, 0));

  // Comparação do Fator R: quanto custaria a mesma receita no III e no V.
  const receitaFatorR = e.atividades.filter((a) => a.tipo === "fatorR").reduce((s, a) => s + a.receita, 0);
  const comparacao = temFatorR
    ? {
        noIII: arredondar(receitaFatorR * aliquotaEfetiva("III", e.rbt12).efetiva),
        noV: arredondar(receitaFatorR * aliquotaEfetiva("V", e.rbt12).efetiva),
        /** Folha mensal média necessária para chegar a 28%. */
        folhaMensalNecessaria: arredondar((e.rbt12 * LIMITES.fatorR) / 12),
        faltaNaFolha12: arredondar(Math.max(0, e.rbt12 * LIMITES.fatorR - e.folha12)),
      }
    : null;

  // Limites: o que importa é a receita do ano-calendário, somando o mês atual.
  const rbaComMes = arredondar(e.rba + receita);
  const tolSub = LIMITES.sublimite * (1 + LIMITES.toleranciaExcesso);
  const tolLim = LIMITES.limite * (1 + LIMITES.toleranciaExcesso);
  type Situacao = "ok" | "sublimiteProximoAno" | "sublimiteImediato" | "exclusaoProximoAno" | "exclusaoImediata";
  let situacao: Situacao = "ok";
  if (rbaComMes > tolLim) situacao = "exclusaoImediata";
  else if (rbaComMes > LIMITES.limite) situacao = "exclusaoProximoAno";
  else if (rbaComMes > tolSub) situacao = "sublimiteImediato";
  else if (rbaComMes > LIMITES.sublimite) situacao = "sublimiteProximoAno";

  return {
    linhas,
    receita,
    das,
    efetivaMedia: receita > 0 ? das / receita : 0,
    porTributo,
    fatorR,
    temFatorR,
    anexoFatorR,
    comparacao,
    acimaDoSublimite: e.rbt12 > LIMITES.sublimite,
    rbaComMes,
    situacao,
  };
}

/**
 * RBT12 de empresa em início de atividade (art. 18, §§ 2º e 3º):
 * no 1º mês, a receita do mês × 12; depois, a média dos meses anteriores × 12.
 */
export function rbt12Proporcional({ mesesAnteriores, receitaAnterior, receitaMes }: { mesesAnteriores: number; receitaAnterior: number; receitaMes: number }) {
  if (mesesAnteriores <= 0) return arredondar(receitaMes * 12);
  return arredondar((receitaAnterior / mesesAnteriores) * 12);
}
