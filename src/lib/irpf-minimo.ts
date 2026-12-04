import { arredondar } from "./folha";

/**
 * Tributação mínima do IRPF (IRPFM) e retenção sobre dividendos, Lei 15.270/2025.
 *
 * - Retenção (Lei 9.250, art. 6º-A): 10% sobre o total pago no mês por uma mesma empresa a uma mesma
 *   pessoa física, quando passar de R$ 50 mil. Desde janeiro de 2026.
 * - IRPFM (art. 16-A): quem recebe mais de R$ 600 mil no ano. Alíquota de (renda ÷ 60.000) − 10%,
 *   até 10% a partir de R$ 1,2 milhão. Desconta o IR da declaração, o IR exclusivo, o redutor e a retenção.
 *   Vale para a renda de 2026, na declaração de 2027.
 * - Redutor (art. 16-B): se a carga da empresa (IRPJ + CSLL ÷ lucro contábil) somada à do sócio passar
 *   de 34%, o excesso sobre os dividendos daquela empresa é devolvido.
 */
export const IRPFM = {
  limiteRetencaoMensal: 50_000,
  aliquotaRetencao: 0.1,
  inicio: 600_000,
  teto: 1_200_000,
  aliquotaMaxima: 0.1,
  /** Soma das alíquotas nominais de IRPJ e CSLL para empresas em geral. */
  cargaNominal: 0.34,
};

/** Alíquota do IRPFM para uma renda anual: 0 até R$ 600 mil, 10% a partir de R$ 1,2 milhão, linear no meio. */
export function aliquotaIrpfm(renda: number) {
  if (renda <= IRPFM.inicio) return 0;
  if (renda >= IRPFM.teto) return IRPFM.aliquotaMaxima;
  return renda / 60_000 / 100 - 0.1;
}

export type EmpresaDividendos = {
  nome: string;
  /** Lucros e dividendos de resultados de 2026 em diante, recebidos no ano. */
  dividendos: number;
  /** Em quantos meses foram pagos, em partes iguais. */
  meses: number;
  /** IRPJ + CSLL da empresa ÷ lucro contábil (0 a 1). */
  cargaEmpresa: number;
};

export type EntradaIrpfm = {
  /** Salários, pró-labore, aluguéis e outros rendimentos tributáveis do ano. */
  tributaveis: number;
  /** IR devido na declaração anual sobre os tributáveis. */
  irDeclaracao: number;
  /** Rendimentos isentos ou de tributação exclusiva que entram na base (CDB, JCP, etc.). */
  outros: number;
  /** IR retido de forma exclusiva sobre esses outros rendimentos. */
  irExclusivo: number;
  empresas: EmpresaDividendos[];
};

export function calcularIrpfm(e: EntradaIrpfm) {
  const empresas = e.empresas
    .filter((x) => x.dividendos > 0)
    .map((x) => {
      const meses = Math.min(12, Math.max(1, Math.floor(x.meses)));
      const porMes = x.dividendos / meses;
      const retido = porMes > IRPFM.limiteRetencaoMensal ? arredondar(x.dividendos * IRPFM.aliquotaRetencao) : 0;
      return { ...x, meses, porMes, retido };
    });

  const dividendos = empresas.reduce((s, x) => s + x.dividendos, 0);
  const renda = e.tributaveis + e.outros + dividendos;
  const aliquota = aliquotaIrpfm(renda);
  const bruto = arredondar(renda * aliquota);

  // Alíquota efetiva do sócio: quanto o IRPFM cresceu por causa dos dividendos, dividido pelos dividendos.
  const rendaSem = renda - dividendos;
  const acrescimo = bruto - rendaSem * aliquotaIrpfm(rendaSem);
  const aliquotaSocio = dividendos > 0 ? acrescimo / dividendos : 0;

  const comRedutor = empresas.map((x) => {
    const excesso = Math.max(0, x.cargaEmpresa + aliquotaSocio - IRPFM.cargaNominal);
    return { ...x, cargaTotal: x.cargaEmpresa + aliquotaSocio, redutor: arredondar(x.dividendos * excesso) };
  });
  const redutor = arredondar(comRedutor.reduce((s, x) => s + x.redutor, 0));

  const devido = arredondar(Math.max(0, bruto - e.irDeclaracao - e.irExclusivo - redutor));
  const retido = arredondar(comRedutor.reduce((s, x) => s + x.retido, 0));
  /** Positivo: a pagar na declaração. Negativo: volta como restituição. */
  const saldo = arredondar(devido - retido);

  return {
    renda,
    dividendos,
    aliquota,
    bruto,
    aliquotaSocio,
    empresas: comRedutor,
    redutor,
    devido,
    retido,
    saldo,
    atingido: renda > IRPFM.inicio,
    /** Todo o IR sobre a renda do ano: declaração, exclusivo e IRPFM (a retenção é antecipação). */
    cargaTotal: renda > 0 ? (e.irDeclaracao + e.irExclusivo + devido) / renda : 0,
  };
}
