/**
 * IRRF sobre aluguel pago por pessoa jurídica a pessoa física (Lei 7.713/88, art. 7º, II,
 * e RIR/2018, art. 688). Exclusões da base: art. 31 da IN RFB 1.500/2014.
 * Recolhimento em DARF, código 3208.
 */
import { arredondar, calcularIrrf } from "./folha";

export type EntradaAluguel = {
  bruto: number;
  administracao: number;
  /** IPTU e condomínio só entram quando são pagos pelo proprietário. */
  iptu: number;
  condominio: number;
  /** Fração do imóvel que pertence a este proprietário (1 = 100%). */
  parte: number;
  dependentes: number;
};

export function calcularAluguel(e: EntradaAluguel) {
  const exclusoes = arredondar(e.administracao + e.iptu + e.condominio);
  const rendimentoImovel = arredondar(Math.max(0, e.bruto - exclusoes));
  const rendimento = arredondar(rendimentoImovel * e.parte);
  const irrf = calcularIrrf({ rendimento, inss: 0, dependentes: e.dependentes });
  const aluguelParte = arredondar(e.bruto * e.parte);
  const administracaoParte = arredondar(e.administracao * e.parte);
  return {
    exclusoes,
    rendimentoImovel,
    rendimento,
    irrf,
    aluguelParte,
    administracaoParte,
    /** O que chega ao proprietário: sua parte do aluguel, menos a administração e o IR retido. */
    recebido: arredondar(Math.max(0, aluguelParte - administracaoParte - irrf.imposto)),
  };
}
