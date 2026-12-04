import { arredondar } from "./folha";

/**
 * Lucro Presumido: IRPJ, CSLL, PIS e Cofins de um trimestre.
 *
 * Acréscimo nos percentuais de presunção sobre a receita acima de R$ 5 milhões por ano
 * (R$ 1,25 milhão por trimestre; a parte não usada passa para os trimestres seguintes do ano):
 * - 2026, LC 224/2025: +10%. IRPJ desde janeiro; CSLL só a partir de abril (noventena).
 * - 2027, LC 239/2026: +20%. IRPJ desde janeiro; CSLL com +10% em janeiro e fevereiro e +20% a partir de março.
 */

export const PRESUMIDO = {
  irpj: 0.15,
  adicionalIrpj: 0.1,
  /** Parcela do lucro trimestral livre do adicional de 10% (R$ 20 mil por mês). */
  limiteAdicional: 60_000,
  csll: 0.09,
  pis: 0.0065,
  cofins: 0.03,
  limiteTrimestral: 1_250_000,
};

export const ANOS = {
  2026: { acrescimoIrpj: 0.1, acrescimoCsll: [0, 0.1, 0.1, 0.1], lei: "LC 224/2025" },
  // 1º trimestre de 2027: janeiro e fevereiro com 10% e março com 20%. Sem regulamentação do rateio,
  // considera os três meses com o mesmo faturamento: (10 + 10 + 20) / 3.
  2027: { acrescimoIrpj: 0.2, acrescimoCsll: [0.4 / 3, 0.2, 0.2, 0.2], lei: "LC 239/2026" },
} as const;
export type Ano = keyof typeof ANOS;

export const ATIVIDADES = {
  comercio: { rotulo: "Comércio e indústria", irpj: 0.08, csll: 0.12, servico: false },
  servicos: { rotulo: "Serviços em geral e profissões regulamentadas", irpj: 0.32, csll: 0.32, servico: true },
  construcaoMaterial: { rotulo: "Construção civil com material (empreitada total)", irpj: 0.08, csll: 0.12, servico: true },
  construcaoMaoObra: { rotulo: "Construção civil só com mão de obra", irpj: 0.32, csll: 0.32, servico: true },
  hospitalar: { rotulo: "Serviços hospitalares e de saúde (com requisitos da Anvisa)", irpj: 0.08, csll: 0.12, servico: true },
  transporteCargas: { rotulo: "Transporte de cargas", irpj: 0.08, csll: 0.12, servico: true },
  transportePassageiros: { rotulo: "Transporte de passageiros", irpj: 0.16, csll: 0.12, servico: true },
  imobiliaria: { rotulo: "Venda de imóveis (atividade imobiliária)", irpj: 0.08, csll: 0.12, servico: false },
  intermediacao: { rotulo: "Intermediação, representação e corretagem", irpj: 0.32, csll: 0.32, servico: true },
  locacao: { rotulo: "Locação e administração de bens e imóveis", irpj: 0.32, csll: 0.32, servico: true },
  combustiveis: { rotulo: "Revenda de combustíveis", irpj: 0.016, csll: 0.12, servico: false },
} as const;
export type Atividade = keyof typeof ATIVIDADES;

/**
 * Quanto da receita do trimestre passa do limite, com a sobra dos trimestres anteriores somada ao limite.
 * `receitas` são as receitas brutas de cada trimestre do ano até o atual; `inicio` é o primeiro trimestre
 * em que o acréscimo vale (a CSLL de 2026 começa no 2º).
 */
export function excedenteDoTrimestre(receitas: number[], inicio = 0) {
  let sobra = 0;
  let limite = 0;
  let excedente = 0;
  for (let t = inicio; t < receitas.length; t++) {
    limite = PRESUMIDO.limiteTrimestral + sobra;
    excedente = Math.max(0, receitas[t] - limite);
    sobra = Math.max(0, limite - receitas[t]);
  }
  return { limite, excedente };
}

export type EntradaPresumido = {
  ano: Ano;
  /** 0 a 3 */
  trimestre: number;
  atividades: { tipo: Atividade; receita: number }[];
  /** Receita bruta dos trimestres anteriores do mesmo ano, na ordem. */
  receitasAnteriores: number[];
  /** Receitas financeiras, ganhos de capital e outras: entram inteiras na base de IRPJ e CSLL. */
  outrasReceitas: number;
  /** Alíquota de ISS do município (0 a 0,05) sobre as receitas de serviço. */
  aliquotaIss: number;
};

export function calcularPresumido(e: EntradaPresumido) {
  const regra = ANOS[e.ano];
  const receita = e.atividades.reduce((s, a) => s + a.receita, 0);
  const receitas = [...e.receitasAnteriores.slice(0, e.trimestre), receita];

  const exIrpj = excedenteDoTrimestre(receitas, 0);
  const inicioCsll = regra.acrescimoCsll.findIndex((a) => a > 0);
  const exCsll = e.trimestre >= inicioCsll ? excedenteDoTrimestre(receitas, inicioCsll) : { limite: 0, excedente: 0 };
  const acrescimoCsll = regra.acrescimoCsll[e.trimestre];

  // O excedente é rateado entre as atividades pela participação de cada uma na receita do trimestre.
  const linhas = e.atividades
    .filter((a) => a.receita > 0)
    .map((a) => {
      const at = ATIVIDADES[a.tipo];
      const parte = receita > 0 ? a.receita / receita : 0;
      const excIrpj = exIrpj.excedente * parte;
      const excCsll = exCsll.excedente * parte;
      const baseIrpj = a.receita * at.irpj + excIrpj * at.irpj * regra.acrescimoIrpj;
      const baseCsll = a.receita * at.csll + excCsll * at.csll * acrescimoCsll;
      return {
        tipo: a.tipo,
        rotulo: at.rotulo,
        receita: a.receita,
        percIrpj: at.irpj,
        percCsll: at.csll,
        excIrpj,
        excCsll,
        baseIrpj,
        baseCsll,
        acrescimoBase: baseIrpj - a.receita * at.irpj,
      };
    });

  const baseIrpj = linhas.reduce((s, l) => s + l.baseIrpj, 0) + e.outrasReceitas;
  const baseCsll = linhas.reduce((s, l) => s + l.baseCsll, 0) + e.outrasReceitas;
  const baseIrpjSem = linhas.reduce((s, l) => s + l.receita * l.percIrpj, 0) + e.outrasReceitas;
  const baseCsllSem = linhas.reduce((s, l) => s + l.receita * l.percCsll, 0) + e.outrasReceitas;

  const irpjDe = (base: number) => ({
    normal: base * PRESUMIDO.irpj,
    adicional: Math.max(0, base - PRESUMIDO.limiteAdicional) * PRESUMIDO.adicionalIrpj,
  });
  const irpj = irpjDe(baseIrpj);
  const irpjSem = irpjDe(baseIrpjSem);

  const receitaServicos = linhas.filter((l) => ATIVIDADES[l.tipo].servico).reduce((s, l) => s + l.receita, 0);

  const tributos = {
    irpj: arredondar(irpj.normal),
    adicional: arredondar(irpj.adicional),
    csll: arredondar(baseCsll * PRESUMIDO.csll),
    pis: arredondar(receita * PRESUMIDO.pis),
    cofins: arredondar(receita * PRESUMIDO.cofins),
    iss: arredondar(receitaServicos * e.aliquotaIss),
  };
  const total = Object.values(tributos).reduce((s, v) => s + v, 0);

  const semAcrescimo = arredondar(irpjSem.normal + irpjSem.adicional + baseCsllSem * PRESUMIDO.csll);
  const comAcrescimo = tributos.irpj + tributos.adicional + tributos.csll;

  return {
    receita,
    receitaServicos,
    linhas,
    baseIrpj: arredondar(baseIrpj),
    baseCsll: arredondar(baseCsll),
    tributos,
    total: arredondar(total),
    aliquotaEfetiva: receita > 0 ? total / receita : 0,
    excedenteIrpj: exIrpj.excedente,
    limiteIrpj: exIrpj.limite,
    excedenteCsll: exCsll.excedente,
    limiteCsll: exCsll.limite,
    acrescimoIrpj: regra.acrescimoIrpj,
    acrescimoCsll,
    custoAcrescimo: arredondar(comAcrescimo - semAcrescimo),
    receitaAno: receitas.reduce((s, v) => s + v, 0),
  };
}
