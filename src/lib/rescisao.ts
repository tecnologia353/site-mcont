/**
 * Rescisão do contrato de trabalho e aviso prévio.
 * - Aviso prévio proporcional: Lei 12.506/2011 (30 dias + 3 por ano completo, até 90).
 * - Projeção do aviso indenizado no tempo de serviço: CLT, art. 487, § 1º, e OJ 82 da SDI-1 do TST.
 * - Férias: CLT, arts. 130, 146 e 147; Súmulas 171 e 261 do TST.
 * - 13º proporcional: Lei 4.090/62 (fração de 15 dias conta como mês).
 * - Acordo entre as partes: CLT, art. 484-A. Contratos a prazo: CLT, arts. 479 e 480.
 * - Prazo de pagamento: 10 dias corridos do término do contrato (CLT, art. 477, § 6º).
 * - Indenização adicional da data-base: Lei 7.238/84, art. 9º, e Súmulas 182 e 314 do TST.
 */
import { TABELAS, arredondar, calcularInssEmpregado, calcularIrrf } from "./folha";
import { diasDeDireito } from "./ferias";

/* ---------- Datas (sempre em UTC, para não depender do fuso do navegador) ---------- */

const DIA = 86_400_000;

/** "2026-03-15" → Date em UTC; texto inválido → null. */
export function lerData(texto: string): Date | null {
  const m = texto.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  return Number.isNaN(d.getTime()) ? null : d;
}

export const somarDias = (d: Date, n: number) => new Date(d.getTime() + n * DIA);

/** Soma meses mantendo o dia; se o mês não tiver o dia, usa o último (31/01 + 1 mês = 28/02). */
export function somarMeses(d: Date, n: number) {
  const ano = d.getUTCFullYear();
  const mes = d.getUTCMonth() + n;
  const ultimo = new Date(Date.UTC(ano, mes + 1, 0)).getUTCDate();
  return new Date(Date.UTC(ano, mes, Math.min(d.getUTCDate(), ultimo)));
}

export const diasEntre = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DIA);

export const formatarData = (d: Date) =>
  d.toLocaleDateString("pt-BR", { timeZone: "UTC", day: "2-digit", month: "2-digit", year: "numeric" });

export const diaDaSemana = (d: Date) => d.toLocaleDateString("pt-BR", { timeZone: "UTC", weekday: "long" });

/** Anos completos entre a admissão e a data. */
export function anosCompletos(admissao: Date, data: Date) {
  let anos = data.getUTCFullYear() - admissao.getUTCFullYear();
  if (somarMeses(admissao, anos * 12) > data) anos--;
  return Math.max(0, anos);
}

/** Início do período aquisitivo em curso na data (último aniversário da admissão). */
export function inicioDoPeriodo(admissao: Date, data: Date) {
  return somarMeses(admissao, anosCompletos(admissao, data) * 12);
}

/** Se o prazo cair no sábado ou domingo, antecipa para a sexta-feira. */
export function antecipaFimDeSemana(d: Date) {
  const dia = d.getUTCDay();
  return dia === 6 ? somarDias(d, -1) : dia === 0 ? somarDias(d, -2) : d;
}

/* ---------- Aviso prévio ---------- */

export const AVISO = { base: 30, porAno: 3, maximo: 90, reducaoDias: 7 } as const;

/** Dias de aviso prévio devidos pelo empregador (Lei 12.506/2011). */
export function diasDeAviso(admissao: Date, dataAviso: Date) {
  const anos = anosCompletos(admissao, dataAviso);
  return { anos, dias: Math.min(AVISO.maximo, AVISO.base + AVISO.porAno * anos) };
}

/* ---------- Avos ---------- */

/** Avos de 13º de um ano: meses com 15 dias ou mais de trabalho até a data final. */
export function avos13(admissao: Date, fim: Date, ano = fim.getUTCFullYear()) {
  let avos = 0;
  const ultimoMes = ano < fim.getUTCFullYear() ? 11 : fim.getUTCMonth();
  for (let mes = 0; mes <= ultimoMes; mes++) {
    const inicioMes = new Date(Date.UTC(ano, mes, 1));
    const fimMes = new Date(Date.UTC(ano, mes + 1, 0));
    const de = admissao > inicioMes ? admissao : inicioMes;
    const ate = fim < fimMes ? fim : fimMes;
    if (ate >= de && diasEntre(de, ate) + 1 >= 15) avos++;
  }
  return avos;
}

/** Avos de férias do período aquisitivo em curso: cada mês completo, ou fração de 15 dias ou mais. */
export function avosFerias(inicio: Date, fim: Date) {
  let avos = 0;
  for (let m = 0; m < 12; m++) {
    const de = somarMeses(inicio, m);
    const ate = somarDias(somarMeses(inicio, m + 1), -1);
    if (fim >= ate) avos++;
    else {
      if (fim >= de && diasEntre(de, fim) + 1 >= 15) avos++;
      break;
    }
  }
  return avos;
}

/* ---------- Motivos ---------- */

export type Motivo =
  | "semJusta"
  | "pedido"
  | "acordo"
  | "justaCausa"
  | "fimContrato"
  | "antecipadaEmpregador"
  | "antecipadaEmpregado";

export const MOTIVOS: Record<
  Motivo,
  {
    rotulo: string;
    /** Há aviso prévio a escolher. */
    aviso: boolean;
    proporcionais: boolean;
    multaFgts: number;
    saqueFgts: string;
    seguro: boolean;
    contratoPrazo: boolean;
  }
> = {
  semJusta: { rotulo: "Dispensa sem justa causa", aviso: true, proporcionais: true, multaFgts: 0.4, saqueFgts: "Saque de 100% do FGTS", seguro: true, contratoPrazo: false },
  pedido: { rotulo: "Pedido de demissão", aviso: true, proporcionais: true, multaFgts: 0, saqueFgts: "Sem saque do FGTS", seguro: false, contratoPrazo: false },
  acordo: { rotulo: "Acordo entre as partes", aviso: true, proporcionais: true, multaFgts: 0.2, saqueFgts: "Saque de até 80% do FGTS", seguro: false, contratoPrazo: false },
  justaCausa: { rotulo: "Dispensa por justa causa", aviso: false, proporcionais: false, multaFgts: 0, saqueFgts: "Sem saque do FGTS", seguro: false, contratoPrazo: false },
  fimContrato: { rotulo: "Fim do contrato a prazo", aviso: false, proporcionais: true, multaFgts: 0, saqueFgts: "Saque de 100% do FGTS", seguro: false, contratoPrazo: false },
  antecipadaEmpregador: {
    rotulo: "Contrato a prazo encerrado antes pela empresa",
    aviso: false,
    proporcionais: true,
    multaFgts: 0.4,
    saqueFgts: "Saque de 100% do FGTS",
    seguro: true,
    contratoPrazo: true,
  },
  antecipadaEmpregado: {
    rotulo: "Contrato a prazo encerrado antes pelo empregado",
    aviso: false,
    proporcionais: true,
    multaFgts: 0,
    saqueFgts: "Sem saque do FGTS",
    seguro: false,
    contratoPrazo: true,
  },
};

/** Como o aviso é cumprido. No pedido de demissão, "indenizado" é o aviso não cumprido pelo empregado. */
export type TipoAviso = "trabalhado" | "indenizado" | "dispensado";

export type Vencidas = "nenhuma" | "simples" | "dobro" | "ambas";

export type EntradaRescisao = {
  motivo: Motivo;
  admissao: Date;
  /** Data do aviso (comunicação) ou, sem aviso, do desligamento. */
  dataAviso: Date;
  tipoAviso: TipoAviso;
  /** Data prevista para o fim do contrato a prazo. */
  fimPrevisto: Date | null;
  salario: number;
  dependentes: number;
  saldoFgts: number;
  vencidas: Vencidas;
  faltas: number;
  adiantamento13: number;
  descontarArt480: boolean;
  outrosDescontos: number;
};

export type Verba = { rotulo: string; detalhe?: string; valor: number };

export function calcularRescisao(e: EntradaRescisao) {
  const m = MOTIVOS[e.motivo];
  const diaria = e.salario / 30;

  /* Datas: saída (último dia), projeção (fim do contrato com o aviso indenizado). */
  const aviso = diasDeAviso(e.admissao, e.dataAviso);
  let tipoAviso: TipoAviso | null = m.aviso ? e.tipoAviso : null;
  if (e.motivo === "acordo") tipoAviso = "indenizado";

  let saida = e.dataAviso;
  let diasAvisoIndenizado = 0;
  let diasAvisoTrabalhado = 0;
  let descontoAvisoDias = 0;

  if (e.motivo === "semJusta" || e.motivo === "acordo") {
    if (tipoAviso === "trabalhado") {
      // O empregado trabalha 30 dias; os dias da proporcionalidade são indenizados.
      diasAvisoTrabalhado = AVISO.base;
      saida = somarDias(e.dataAviso, AVISO.base);
      diasAvisoIndenizado = aviso.dias - AVISO.base;
    } else {
      diasAvisoIndenizado = e.motivo === "acordo" ? Math.floor(aviso.dias / 2) : aviso.dias;
    }
  } else if (e.motivo === "pedido") {
    // O aviso do empregado é sempre de 30 dias.
    if (tipoAviso === "trabalhado") {
      diasAvisoTrabalhado = AVISO.base;
      saida = somarDias(e.dataAviso, AVISO.base);
    } else if (tipoAviso === "indenizado") {
      descontoAvisoDias = AVISO.base;
    }
  }
  const projecao = somarDias(saida, diasAvisoIndenizado);

  /* Contratos a prazo encerrados antes: metade dos dias que faltavam (arts. 479 e 480). */
  const diasRestantes = m.contratoPrazo && e.fimPrevisto ? Math.max(0, diasEntre(saida, e.fimPrevisto)) : 0;
  const indenizacao479 = e.motivo === "antecipadaEmpregador" ? arredondar(diaria * diasRestantes * 0.5) : 0;
  const desconto480 = e.motivo === "antecipadaEmpregado" && e.descontarArt480 ? arredondar(diaria * diasRestantes * 0.5) : 0;

  /* Saldo de salário: dias trabalhados no mês da saída, com divisor 30. */
  const inicioMes = new Date(Date.UTC(saida.getUTCFullYear(), saida.getUTCMonth(), 1));
  const ultimoDiaMes = new Date(Date.UTC(saida.getUTCFullYear(), saida.getUTCMonth() + 1, 0));
  const inicioSaldo = e.admissao > inicioMes ? e.admissao : inicioMes;
  let diasSaldo = Math.max(0, diasEntre(inicioSaldo, saida) + 1);
  if (inicioSaldo.getTime() === inicioMes.getTime() && saida.getTime() === ultimoDiaMes.getTime()) diasSaldo = 30;
  diasSaldo = Math.min(30, diasSaldo);
  const saldoSalario = arredondar(diaria * diasSaldo);

  // No acordo, paga-se metade do aviso integral (39 dias → 19,5 dias de salário).
  const avisoIndenizado =
    e.motivo === "acordo" && tipoAviso === "indenizado" ? arredondar(diaria * aviso.dias * 0.5) : arredondar(diaria * diasAvisoIndenizado);
  const detalheAviso =
    e.motivo === "acordo" && tipoAviso === "indenizado" ? `Metade de ${aviso.dias} dias` : `${diasAvisoIndenizado} dias`;

  /* 13º proporcional. Se a projeção do aviso passar para o ano seguinte, somam-se os avos dos dois anos. */
  const avosPorAno: { ano: number; avos: number }[] = [];
  if (m.proporcionais) {
    for (let ano = saida.getUTCFullYear(); ano <= projecao.getUTCFullYear(); ano++) {
      avosPorAno.push({ ano, avos: avos13(e.admissao, projecao, ano) });
    }
  }
  const avos13Total = avosPorAno.reduce((s, a) => s + a.avos, 0);
  const detalhe13 = avosPorAno
    .filter((a) => a.avos > 0)
    .map((a) => `${a.avos}/12 de ${a.ano}`)
    .join(" + ");
  const decimo = arredondar((e.salario / 12) * avos13Total);

  /* Férias. Na justa causa, só as vencidas (Súmula 171 do TST). */
  const inicioAtual = inicioDoPeriodo(e.admissao, projecao);
  const completouNaProjecao = inicioAtual > inicioDoPeriodo(e.admissao, saida);
  const avosFer = m.proporcionais ? avosFerias(inicioAtual, projecao) : 0;
  const diasDireito = diasDeDireito(e.faltas);
  const feriasProp = arredondar((e.salario / 12) * avosFer * (diasDireito / 30));

  const periodosSimples = (e.vencidas === "simples" || e.vencidas === "ambas" ? 1 : 0) + (completouNaProjecao ? 1 : 0);
  const periodosDobro = e.vencidas === "dobro" || e.vencidas === "ambas" ? 1 : 0;
  const feriasVencidas = arredondar(e.salario * periodosSimples);
  const feriasDobro = arredondar(e.salario * 2 * periodosDobro);
  const tercoFerias = arredondar((feriasProp + feriasVencidas + feriasDobro) / 3);

  /* Descontos: INSS e IR do saldo de salário; INSS e IR do 13º, separados. */
  const inssSaldo = calcularInssEmpregado(saldoSalario);
  const irSaldo = calcularIrrf({ rendimento: saldoSalario, inss: inssSaldo.total, dependentes: e.dependentes });
  const inss13 = calcularInssEmpregado(decimo);
  const ir13 = calcularIrrf({ rendimento: decimo, inss: inss13.total, dependentes: e.dependentes });
  const descontoAviso = arredondar(diaria * descontoAvisoDias);

  const proventos: Verba[] = [
    { rotulo: "Saldo de salário", detalhe: `${diasSaldo} dias`, valor: saldoSalario },
    { rotulo: "Aviso prévio indenizado", detalhe: detalheAviso, valor: avisoIndenizado },
    { rotulo: "13º salário proporcional", detalhe: detalhe13, valor: decimo },
    { rotulo: "Férias proporcionais", detalhe: `${avosFer}/12 avos${diasDireito < 30 ? ` · ${diasDireito} dias de direito` : ""}`, valor: feriasProp },
    {
      rotulo: "Férias vencidas",
      detalhe: completouNaProjecao ? "Inclui o período completado na projeção do aviso" : `${periodosSimples} período`,
      valor: feriasVencidas,
    },
    { rotulo: "Férias vencidas em dobro", detalhe: "Fora do prazo de concessão (art. 137)", valor: feriasDobro },
    { rotulo: "1/3 constitucional sobre férias", valor: tercoFerias },
    { rotulo: "Indenização do art. 479", detalhe: `Metade de ${diasRestantes} dias restantes`, valor: indenizacao479 },
  ].filter((v) => v.valor > 0);

  const descontos: Verba[] = [
    { rotulo: "INSS sobre saldo de salário", valor: inssSaldo.total },
    { rotulo: "IRRF sobre saldo de salário", valor: irSaldo.imposto },
    { rotulo: "INSS sobre 13º", valor: inss13.total },
    { rotulo: "IRRF sobre 13º", detalhe: "Tributação exclusiva", valor: ir13.imposto },
    { rotulo: "Aviso prévio não cumprido", detalhe: `${descontoAvisoDias} dias`, valor: descontoAviso },
    { rotulo: "Desconto do art. 480", detalhe: `Metade de ${diasRestantes} dias restantes`, valor: desconto480 },
    { rotulo: "Adiantamento do 13º já pago", valor: Math.min(e.adiantamento13, decimo) },
    { rotulo: "Outros descontos", valor: e.outrosDescontos },
  ].filter((v) => v.valor > 0);

  const totalProventos = arredondar(proventos.reduce((s, v) => s + v.valor, 0));
  const totalDescontos = arredondar(descontos.reduce((s, v) => s + v.valor, 0));

  /* FGTS do mês da rescisão (saldo, aviso indenizado e 13º) e multa. Férias indenizadas não têm FGTS. */
  const fgtsRescisorio = arredondar((saldoSalario + avisoIndenizado + decimo) * TABELAS.fgts);
  const baseMulta = arredondar(e.saldoFgts + fgtsRescisorio);
  const multaFgts = arredondar(baseMulta * m.multaFgts);

  const prazo = antecipaFimDeSemana(somarDias(saida, 10));

  return {
    motivo: m,
    tipoAviso,
    aviso,
    diasAvisoTrabalhado,
    diasAvisoIndenizado,
    saida,
    projecao,
    diasRestantes,
    proventos,
    descontos,
    totalProventos,
    totalDescontos,
    liquido: arredondar(Math.max(0, totalProventos - totalDescontos)),
    irSaldo,
    ir13,
    fgtsRescisorio,
    baseMulta,
    multaFgts,
    prazo,
    completouNaProjecao,
  };
}

/* ---------- Simulador de aviso prévio ---------- */

export type EntradaAviso = {
  admissao: Date;
  dataAviso: Date;
  tipo: "trabalhado" | "indenizado";
  /** Redução da jornada no aviso trabalhado: 2 horas por dia ou 7 dias corridos no fim (art. 488). */
  reducao: "horas" | "dias";
  /** Mês da data-base da categoria (0 = janeiro), ou null. */
  mesDataBase: number | null;
};

export function simularAviso(e: EntradaAviso) {
  const { anos, dias } = diasDeAviso(e.admissao, e.dataAviso);
  const trabalhados = e.tipo === "trabalhado" ? AVISO.base : 0;
  const indenizados = dias - trabalhados;

  // Os dias do aviso contam a partir do dia seguinte à comunicação (Súmula 380 do TST).
  const fimTrabalho = e.tipo === "trabalhado" ? somarDias(e.dataAviso, AVISO.base) : e.dataAviso;
  const ultimoDiaTrabalhado = e.tipo === "trabalhado" && e.reducao === "dias" ? somarDias(fimTrabalho, -AVISO.reducaoDias) : fimTrabalho;
  const projecao = somarDias(e.dataAviso, dias);
  const prazoPagamento = antecipaFimDeSemana(somarDias(fimTrabalho, 10));

  let dataBase: { data: Date; situacao: "indenizacao" | "reajuste" | "fora" } | null = null;
  if (e.mesDataBase !== null) {
    let data = new Date(Date.UTC(e.dataAviso.getUTCFullYear(), e.mesDataBase, 1));
    if (data <= e.dataAviso) data = new Date(Date.UTC(e.dataAviso.getUTCFullYear() + 1, e.mesDataBase, 1));
    const inicioJanela = somarDias(data, -30);
    const situacao = projecao >= data ? "reajuste" : projecao >= inicioJanela ? "indenizacao" : "fora";
    dataBase = { data, situacao };
  }

  return { anos, dias, trabalhados, indenizados, fimTrabalho, ultimoDiaTrabalhado, projecao, prazoPagamento, dataBase };
}
