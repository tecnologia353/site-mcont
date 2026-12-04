/**
 * Cálculos de folha usados pelas calculadoras de salário líquido e pró-labore.
 *
 * ATUALIZAÇÃO ANUAL: todos os valores legais ficam em TABELAS, logo abaixo.
 * Fontes (vigência a partir de janeiro de 2026):
 * - INSS: Portaria Interministerial MPS/MF nº 13, de 9/1/2026 (teto R$ 8.475,55).
 * - IRRF: Receita Federal, "Tributação de 2026" e Lei 15.270/2025 (redução mensal).
 *   https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026
 */

export const TABELAS = {
  ano: 2026,
  /** Salário mínimo nacional (Decreto de janeiro de 2026). */
  salarioMinimo: 1621.0,
  /** INSS de empregados: alíquotas progressivas por faixa do salário de contribuição. */
  inssEmpregado: [
    { ate: 1621.0, aliquota: 0.075 },
    { ate: 2902.84, aliquota: 0.09 },
    { ate: 4354.27, aliquota: 0.12 },
    { ate: 8475.55, aliquota: 0.14 },
  ],
  /** Contribuinte individual (sócio com pró-labore): 11% até o teto. */
  inssContribuinteIndividual: 0.11,
  tetoInss: 8475.55,
  /** Contribuição patronal sobre o pró-labore fora do Simples (e no Simples anexo IV). */
  cppPatronal: 0.2,
  fgts: 0.08,
  valeTransporte: 0.06,
  /** IRRF mensal: base de cálculo até `ate`, alíquota e parcela a deduzir. */
  irrf: [
    { ate: 2428.8, aliquota: 0, deduzir: 0 },
    { ate: 2826.65, aliquota: 0.075, deduzir: 182.16 },
    { ate: 3751.05, aliquota: 0.15, deduzir: 394.16 },
    { ate: 4664.68, aliquota: 0.225, deduzir: 675.49 },
    { ate: Infinity, aliquota: 0.275, deduzir: 908.73 },
  ],
  deducaoDependente: 189.59,
  descontoSimplificado: 607.2,
  /** Lei 15.270/2025: redução do IRRF conforme o rendimento tributável bruto do mês. */
  reducao: {
    isencaoAte: 5000.0,
    reducaoMaxima: 312.89,
    faixaAte: 7350.0,
    constante: 978.62,
    fator: 0.133145,
  },
} as const;

/** Arredonda para centavos, meio para cima (121,575 → 121,58), sem o erro de ponto flutuante. */
export const arredondar = (v: number) => Math.round(Number((v * 100).toPrecision(12))) / 100;

export const formatarReais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2 });

/** Converte o texto digitado ("3.500,50", "3500.5", "R$ 3.500") em número. */
export function lerValor(texto: string): number {
  const limpo = texto.replace(/[^\d,.-]/g, "");
  if (!limpo) return 0;
  // Com vírgula, ela é o separador decimal e os pontos são milhares.
  const normal = limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
  const n = Number(normal);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export type FaixaInss = { aliquota: number; base: number; valor: number };

/** INSS do empregado, faixa por faixa (já limitado ao teto). */
export function calcularInssEmpregado(salario: number) {
  const faixas: FaixaInss[] = [];
  let anterior = 0;
  let total = 0;
  for (const f of TABELAS.inssEmpregado) {
    if (salario <= anterior) break;
    const base = Math.min(salario, f.ate) - anterior;
    const valor = base * f.aliquota;
    faixas.push({ aliquota: f.aliquota, base: arredondar(base), valor: arredondar(valor) });
    total += valor;
    anterior = f.ate;
  }
  return { total: arredondar(total), faixas, noTeto: salario >= TABELAS.tetoInss };
}

/** INSS do sócio (contribuinte individual): 11% limitado ao teto. */
export function calcularInssProLabore(valor: number) {
  const base = Math.min(valor, TABELAS.tetoInss);
  return { total: arredondar(base * TABELAS.inssContribuinteIndividual), base, noTeto: valor >= TABELAS.tetoInss };
}

export type ResultadoIrrf = {
  /** Deduções legais: INSS + dependentes + pensão. */
  deducoesLegais: number;
  usouSimplificado: boolean;
  deducaoUsada: number;
  base: number;
  aliquota: number;
  impostoTabela: number;
  reducao: number;
  imposto: number;
};

/**
 * IRRF mensal com a redução da Lei 15.270/2025.
 * A fonte pagadora usa o que for mais vantajoso: deduções legais ou desconto simplificado.
 * A redução é calculada sobre o rendimento tributável BRUTO (exemplos oficiais da Receita).
 */
export function calcularIrrf({
  rendimento,
  inss,
  dependentes = 0,
  pensao = 0,
}: {
  rendimento: number;
  inss: number;
  dependentes?: number;
  pensao?: number;
}): ResultadoIrrf {
  const deducoesLegais = arredondar(inss + dependentes * TABELAS.deducaoDependente + pensao);
  const usouSimplificado = TABELAS.descontoSimplificado > deducoesLegais;
  const deducaoUsada = usouSimplificado ? TABELAS.descontoSimplificado : deducoesLegais;
  const base = arredondar(Math.max(0, rendimento - deducaoUsada));

  const faixa = TABELAS.irrf.find((f) => base <= f.ate) ?? TABELAS.irrf[TABELAS.irrf.length - 1];
  const impostoTabela = arredondar(Math.max(0, base * faixa.aliquota - faixa.deduzir));

  const r = TABELAS.reducao;
  let reducaoBruta = 0;
  if (rendimento <= r.isencaoAte) reducaoBruta = r.reducaoMaxima;
  else if (rendimento <= r.faixaAte) reducaoBruta = Math.max(0, r.constante - r.fator * rendimento);
  const reducao = arredondar(Math.min(impostoTabela, reducaoBruta));

  return {
    deducoesLegais,
    usouSimplificado,
    deducaoUsada,
    base,
    aliquota: faixa.aliquota,
    impostoTabela,
    reducao,
    imposto: arredondar(impostoTabela - reducao),
  };
}

export type EntradaSalario = {
  bruto: number;
  dependentes: number;
  pensao: number;
  valeTransporte: boolean;
  outrosDescontos: number;
};

export function calcularSalarioLiquido(e: EntradaSalario) {
  const inss = calcularInssEmpregado(e.bruto);
  const irrf = calcularIrrf({ rendimento: e.bruto, inss: inss.total, dependentes: e.dependentes, pensao: e.pensao });
  const vt = e.valeTransporte ? arredondar(e.bruto * TABELAS.valeTransporte) : 0;
  const descontos = arredondar(inss.total + irrf.imposto + vt + e.pensao + e.outrosDescontos);
  return {
    inss,
    irrf,
    valeTransporte: vt,
    descontos,
    liquido: arredondar(Math.max(0, e.bruto - descontos)),
    fgts: arredondar(e.bruto * TABELAS.fgts),
  };
}

export type EntradaProLabore = {
  valor: number;
  dependentes: number;
  pensao: number;
  /** Empresa no Simples Nacional (anexos I, II, III ou V): sem a CPP de 20% sobre o pró-labore. */
  simples: boolean;
};

export function calcularProLabore(e: EntradaProLabore) {
  const inss = calcularInssProLabore(e.valor);
  const irrf = calcularIrrf({ rendimento: e.valor, inss: inss.total, dependentes: e.dependentes, pensao: e.pensao });
  const descontos = arredondar(inss.total + irrf.imposto + e.pensao);
  const cpp = e.simples ? 0 : arredondar(e.valor * TABELAS.cppPatronal);
  return {
    inss,
    irrf,
    descontos,
    liquido: arredondar(Math.max(0, e.valor - descontos)),
    cpp,
    custoEmpresa: arredondar(e.valor + cpp),
  };
}
