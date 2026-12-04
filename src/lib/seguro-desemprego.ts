/**
 * Seguro-desemprego (Lei 7.998/90 e Lei 13.134/2015).
 * ATUALIZAÇÃO ANUAL: faixas reajustadas pelo MTE, vigentes desde 11/1/2026.
 */
import { TABELAS, arredondar } from "./folha";

export const SEGURO = {
  ano: 2026,
  piso: TABELAS.salarioMinimo,
  teto: 2518.65,
  faixa1Ate: 2222.17,
  faixa1Fator: 0.8,
  faixa2Ate: 3703.99,
  faixa2Fixo: 1777.74,
  faixa2Fator: 0.5,
} as const;

export type Solicitacao = "1" | "2" | "3";

/** Carência (meses trabalhados) e número de parcelas por solicitação. */
const REGRAS: Record<Solicitacao, { carencia: number; janela: number; faixas: { de: number; parcelas: number }[] }> = {
  "1": { carencia: 12, janela: 18, faixas: [{ de: 24, parcelas: 5 }, { de: 12, parcelas: 4 }] },
  "2": { carencia: 9, janela: 12, faixas: [{ de: 24, parcelas: 5 }, { de: 12, parcelas: 4 }, { de: 9, parcelas: 3 }] },
  "3": { carencia: 6, janela: 6, faixas: [{ de: 24, parcelas: 5 }, { de: 12, parcelas: 4 }, { de: 6, parcelas: 3 }] },
};

export function regraDaSolicitacao(s: Solicitacao) {
  return REGRAS[s];
}

export function valorDaParcela(media: number) {
  const s = SEGURO;
  let valor: number;
  let faixa: 1 | 2 | 3;
  if (media <= s.faixa1Ate) {
    valor = media * s.faixa1Fator;
    faixa = 1;
  } else if (media <= s.faixa2Ate) {
    valor = (media - s.faixa1Ate) * s.faixa2Fator + s.faixa2Fixo;
    faixa = 2;
  } else {
    valor = s.teto;
    faixa = 3;
  }
  const noPiso = valor < s.piso;
  return { valor: arredondar(Math.min(s.teto, Math.max(s.piso, valor))), faixa, noPiso };
}

export function calcularSeguro({ salarios, meses, solicitacao }: { salarios: number[]; meses: number; solicitacao: Solicitacao }) {
  const informados = salarios.filter((v) => v > 0);
  const media = informados.length ? arredondar(informados.reduce((a, b) => a + b, 0) / informados.length) : 0;
  const regra = REGRAS[solicitacao];
  const temDireito = meses >= regra.carencia;
  const parcelas = temDireito ? (regra.faixas.find((f) => meses >= f.de)?.parcelas ?? 0) : 0;
  const parcela = valorDaParcela(media);
  return {
    media,
    salariosNaMedia: informados.length,
    regra,
    temDireito,
    parcelas,
    parcela,
    total: arredondar(parcela.valor * parcelas),
  };
}
