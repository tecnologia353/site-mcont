/**
 * Conteúdo do site em um só lugar.
 * Textos entre colchetes [ ] são pendências: precisam do dado real antes de publicar.
 * Fontes: Instagram @mcontcontabil, linktr.ee/mcontcontabil e cadastro público (endereços a confirmar).
 */

export const empresa = {
  nome: "MCont",
  nomeFormal: "MCONT Assessoria Contábil",
  slogan: "O escritório de contabilidade e assessoria empresarial da sua confiança.",
  valores: "Qualidade, competência, ética e credibilidade.",
  whatsapp: "(17) 98808-7430",
  instagram: "@mcontcontabil",
  instagramUrl: "https://www.instagram.com/mcontcontabil/",
  cnpj: "[00.000.000/0001-00]",
  crc: "[número]",
  areaClienteUrl: "#contato",
};

/** Texto ainda pendente (entre colchetes)? */
export const pendente = (valor: string) => valor.trim().startsWith("[");

/**
 * Link do WhatsApp com mensagem pronta. Enquanto o número for pendência, leva para a seção de contato.
 */
export function linkWhatsApp(mensagem = "Olá! Vim pelo site da MCont e gostaria de falar com um contador.") {
  if (pendente(empresa.whatsapp)) return "/#contato";
  const numero = empresa.whatsapp.replace(/\D/g, "");
  return `https://wa.me/55${numero}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Imagens do site. `null` = ainda sem arquivo (mostra o espaço reservado).
 * Imagens comerciais geradas pelo Codex; trocar por fotos reais da equipe quando houver.
 */
export const imagens = {
  vitrine: "/imagens/vitrine-escritorio.webp" as string | null,
  atendimento: "/imagens/atendimento-contador.webp" as string | null,
  conteudoEscala: "/imagens/conteudo-escala-6x1.webp" as string | null,
  conteudoMei: "/imagens/conteudo-mei-dividas.webp" as string | null,
  conteudoEvento: "/imagens/conteudo-evento.webp" as string | null,
};

export const unidades = [
  {
    cidade: "São José do Rio Preto",
    curto: "Rio Preto",
    endereco: "Rua Santos Dumont, 107",
    mapa: "https://www.google.com/maps/search/?api=1&query=Rua+Santos+Dumont+107+S%C3%A3o+Jos%C3%A9+do+Rio+Preto",
  },
  {
    cidade: "Jaci",
    curto: "Jaci",
    endereco: "Rua São Benedito, 531, Centro",
    mapa: "https://www.google.com/maps/search/?api=1&query=Rua+S%C3%A3o+Benedito+531+Jaci+SP",
  },
];

/**
 * Ferramentas gratuitas do site. Cada nova ferramenta entra aqui e aparece
 * automaticamente na página /ferramentas/ e no rodapé.
 */
export const ferramentas = [
  {
    rotulo: "Calculadora de jornada",
    descricao: "Horas diurnas e noturnas com hora reduzida",
    resumo:
      "Informe entrada, intervalo e saída de cada dia e veja as horas diurnas e noturnas já convertidas pela hora reduzida de 52min30s, com totais da semana e do mês.",
    area: "Departamento pessoal",
    selos: ["CLT, art. 73", "Súmula 60 do TST"],
    icone: "relogio",
    href: "/calculadora-de-jornada/",
  },
  {
    rotulo: "Calculadora de salário líquido",
    descricao: "Salário com descontos de INSS e IR 2026",
    resumo:
      "Informe o salário bruto e veja o valor líquido com INSS, Imposto de Renda, dependentes e vale-transporte, já com a isenção até R$ 5 mil de 2026.",
    area: "Departamento pessoal",
    selos: ["Tabelas 2026", "Lei 15.270/2025"],
    icone: "carteira",
    href: "/calculadora-salario-liquido/",
  },
  {
    rotulo: "Calculadora de pró-labore",
    descricao: "Pró-labore líquido do sócio e custo para a empresa",
    resumo:
      "Calcule o pró-labore líquido do sócio com INSS de 11% e Imposto de Renda de 2026, e veja quanto ele custa para a empresa no seu regime tributário.",
    area: "Societário e tributário",
    selos: ["INSS 11%", "Tabelas 2026"],
    icone: "maleta",
    href: "/calculadora-pro-labore/",
  },
  {
    rotulo: "Calculadora de rescisão",
    descricao: "Verbas rescisórias, multa do FGTS e prazo",
    resumo:
      "Escolha o motivo do desligamento e veja saldo de salário, aviso prévio proporcional, 13º, férias, multa do FGTS, descontos e o prazo de pagamento.",
    area: "Departamento pessoal",
    selos: ["7 tipos de desligamento", "Tabelas 2026"],
    icone: "documento",
    href: "/calculadora-rescisao/",
  },
  {
    rotulo: "Simulador de aviso prévio",
    descricao: "Dias de aviso, datas e prazo de pagamento",
    resumo:
      "Veja os dias de aviso proporcional, o último dia de trabalho, a data de saída na carteira, o prazo para pagar a rescisão e o efeito da data-base.",
    area: "Departamento pessoal",
    selos: ["Lei 12.506/2011", "Data-base"],
    icone: "calendario",
    href: "/simulador-aviso-previo/",
  },
  {
    rotulo: "Calculadora de férias",
    descricao: "Férias com 1/3, abono e descontos de 2026",
    resumo:
      "Calcule o recibo de férias com 1/3 constitucional, venda de 10 dias, adiantamento do 13º e os descontos de INSS e Imposto de Renda de 2026.",
    area: "Departamento pessoal",
    selos: ["CLT, arts. 129 a 145", "Tabelas 2026"],
    icone: "sol",
    href: "/calculadora-de-ferias/",
  },
  {
    rotulo: "Calculadora de horas extras",
    descricao: "Horas extras, adicional noturno e DSR",
    resumo:
      "Informe o salário e as horas do mês e veja o valor das horas extras de 50% e 100%, do adicional noturno com hora reduzida e do reflexo no DSR.",
    area: "Departamento pessoal",
    selos: ["CLT, arts. 59 e 73", "Súmula 172 do TST"],
    icone: "cronometro",
    href: "/calculadora-horas-extras/",
  },
  {
    rotulo: "Custo do funcionário",
    descricao: "Quanto custa um empregado CLT para a empresa",
    resumo:
      "Veja o custo mensal e anual de um empregado com FGTS, INSS patronal, RAT, terceiros, provisões de 13º e férias e benefícios, no regime da sua empresa.",
    area: "Departamento pessoal",
    selos: ["Simples, Presumido e Real", "Provisões"],
    icone: "equipe",
    href: "/calculadora-custo-funcionario/",
  },
  {
    rotulo: "Calculadora de RPA",
    descricao: "Pagamento a autônomo com INSS, IR e ISS",
    resumo:
      "Calcule o Recibo de Pagamento a Autônomo com INSS de 11%, IRRF de 2026, ISS e SEST/SENAT, do bruto para o líquido ou do líquido para o bruto.",
    area: "Departamento pessoal",
    selos: ["INSS 11%", "Cálculo reverso"],
    icone: "recibo",
    href: "/calculadora-rpa/",
  },
  {
    rotulo: "Calculadora de seguro-desemprego",
    descricao: "Valor e número de parcelas em 2026",
    resumo:
      "Informe os últimos salários e o tempo de trabalho e veja o valor de cada parcela e quantas parcelas você deve receber, com a tabela de 2026.",
    area: "Departamento pessoal",
    selos: ["Tabela 2026", "Lei 7.998/90"],
    icone: "guardaChuva",
    href: "/calculadora-seguro-desemprego/",
  },
  {
    rotulo: "Calculadora de salário intermitente",
    descricao: "Recibo do intermitente com férias, 13º e encargos",
    resumo:
      "Calcule o pagamento do trabalhador intermitente por hora ou dia, com DSR, férias com 1/3, 13º proporcional, INSS, IR e FGTS.",
    area: "Departamento pessoal",
    selos: ["CLT, art. 452-A", "Tabelas 2026"],
    icone: "alarme",
    href: "/calculadora-intermitente/",
  },
  {
    rotulo: "IR sobre aluguel",
    descricao: "Imposto retido no aluguel pago por empresa",
    resumo:
      "Calcule o Imposto de Renda que a empresa inquilina deve reter do aluguel pago a pessoa física, com despesas dedutíveis e a isenção até R$ 5 mil.",
    area: "Imposto de Renda",
    selos: ["DARF 3208", "Lei 15.270/2025"],
    icone: "casa",
    href: "/calculadora-ir-aluguel/",
  },
  {
    rotulo: "IRPF mínimo e dividendos",
    descricao: "Tributação mínima de altas rendas e retenção de 10%",
    resumo:
      "Simule o IRPF mínimo de quem ganha mais de R$ 600 mil por ano, a retenção de 10% sobre dividendos acima de R$ 50 mil por mês e o redutor de 34%.",
    area: "Imposto de Renda",
    selos: ["Lei 15.270/2025", "Declaração 2027"],
    icone: "moedas",
    href: "/calculadora-irpf-minimo/",
  },
  {
    rotulo: "Calculadora do Simples Nacional",
    descricao: "DAS do mês, Fator R e limites do Simples",
    resumo:
      "Calcule o DAS do mês pelos anexos I a V, veja a alíquota efetiva e os tributos dentro da guia, simule o Fator R e acompanhe o sublimite e o limite do Simples.",
    area: "Societário e tributário",
    selos: ["LC 123/2006", "Fator R"],
    icone: "calculadora",
    href: "/calculadora-simples-nacional/",
  },
  {
    rotulo: "Calculadora do Lucro Presumido",
    descricao: "IRPJ, CSLL, PIS e Cofins com o acréscimo da LC 224",
    resumo:
      "Calcule os impostos do trimestre no Lucro Presumido, com o acréscimo na presunção para receitas acima de R$ 5 milhões (LC 224/2025 em 2026 e LC 239/2026 em 2027).",
    area: "Societário e tributário",
    selos: ["LC 224/2025", "LC 239/2026"],
    icone: "porcentagem",
    href: "/calculadora-lucro-presumido/",
  },
] as const;

/** Menu principal: Início, Ferramentas e Contato. */
export const navegacao = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Ferramentas", href: "/ferramentas/" },
  { rotulo: "Contato", href: "/#contato" },
] as const;

export const diferenciais = [
  {
    titulo: "Atendimento pelo nome",
    texto: "Você fala com quem conhece a sua empresa, não com um protocolo. Pelo WhatsApp ou pessoalmente.",
  },
  {
    titulo: "Uma equipe por departamento",
    texto: "Fiscal, contábil, pessoal e societário com especialistas dedicados, conversando entre si.",
  },
  {
    titulo: "Duas unidades na região",
    texto: "Escritórios em São José do Rio Preto e em Jaci, para quando você preferir sentar e conversar.",
  },
  {
    titulo: "Mudanças explicadas sem juridiquês",
    texto: "Reforma tributária, escala 6x1, regras do MEI: avisamos o que muda e o que você precisa fazer.",
  },
];

/** Números da seção "Por que a MCont". */
export const numeros = [
  { valor: "5", rotulo: "anos de experiência" },
  { valor: "1.200+", rotulo: "empresas atendidas" },
  { valor: "2", rotulo: "unidades na região" },
];

export const perguntas = [
  {
    pergunta: "Quanto custa a contabilidade da MCont?",
    resposta:
      "Depende do regime de impostos, do faturamento, do número de funcionários e do volume de notas. Depois de uma conversa rápida, enviamos uma proposta com o valor fechado, sem surpresas.",
  },
  {
    pergunta: "Como funciona a troca de contador?",
    resposta:
      "Você não precisa resolver nada com o escritório anterior. A MCont pede os documentos e arquivos, revisa impostos, folha e pendências, e assume a rotina sem deixar nenhuma obrigação para trás.",
  },
  {
    pergunta: "Quanto tempo leva para abrir uma empresa?",
    resposta:
      "Um MEI costuma ficar pronto no mesmo dia. Para outros tipos de empresa, o prazo depende da atividade e da prefeitura por causa de inscrições e alvarás. Na conversa inicial já passamos a estimativa para o seu caso.",
  },
  {
    pergunta: "Sou MEI. Preciso mesmo de contador?",
    resposta:
      "A lei não obriga, mas ajuda muito: DAS em dia, declaração anual no prazo e aviso antes de passar do limite de faturamento. E, quando o negócio crescer, ajudamos na mudança para microempresa.",
  },
  {
    pergunta: "Vocês atendem empresas de outras cidades?",
    resposta:
      "Sim. Boa parte do atendimento acontece pelo WhatsApp e por meios digitais, então atendemos empresas de toda a região, além das unidades de Rio Preto e Jaci.",
  },
  {
    pergunta: "O que a reforma tributária muda para a minha empresa?",
    resposta:
      "Aos poucos, PIS, Cofins, IPI, ICMS e ISS dão lugar à CBS e ao IBS, numa transição que vai até 2033. Os efeitos variam com o regime e o setor. Acompanhamos cada etapa e mostramos o impacto nos seus números.",
  },
];

export const novidade = {
  texto: "Novo: o que a escala 6x1 muda na sua folha",
  href: "#conteudos",
};

export const areas = [
  "Fiscal",
  "Contábil",
  "Departamento pessoal",
  "Societário",
  "Financeiro",
  "Tributário",
  "MEI",
  "MEI Caminhoneiro",
  "Abertura de empresa",
];

export type IconeServico = "fiscal" | "contabil" | "pessoal" | "societario" | "financeiro" | "mei";

export const servicos: {
  icone: IconeServico;
  titulo: string;
  texto: string;
  itens: string[];
  destaque?: boolean;
}[] = [
  {
    icone: "fiscal",
    titulo: "Fiscal e tributário",
    texto: "Apuração de impostos, guias no prazo e planejamento tributário para pagar só o que é devido.",
    itens: ["Simples Nacional", "Lucro Presumido", "Reforma tributária"],
  },
  {
    icone: "contabil",
    titulo: "Contábil",
    texto: "Escrituração, balancetes e balanço que mostram como a empresa está de verdade.",
    itens: ["Balancete mensal", "Balanço anual"],
  },
  {
    icone: "pessoal",
    titulo: "Departamento pessoal",
    texto: "Folha, férias, rescisões e eSocial, com as mudanças de escala explicadas sem juridiquês.",
    itens: ["Folha de pagamento", "eSocial", "Escala 6x1"],
  },
  {
    icone: "societario",
    titulo: "Societário",
    texto: "Abertura, alteração e encerramento de empresa, com contrato social e alvarás em ordem.",
    itens: ["Abertura de empresa", "Alterações contratuais"],
  },
  {
    icone: "financeiro",
    titulo: "Financeiro",
    texto: "Organização de contas a pagar e receber para você decidir com números na mão.",
    itens: ["Fluxo de caixa", "Assessoria empresarial"],
  },
  {
    icone: "mei",
    titulo: "MEI e MEI Caminhoneiro",
    texto: "Abertura, DAS em dia e declaração anual para quem trabalha sozinho ou na estrada.",
    itens: ["DAS mensal", "Declaração anual (DASN)"],
    destaque: true,
  },
];

export const casos = [
  {
    id: "abrir",
    aba: "Quero abrir uma empresa",
    resumo: "Do tipo de empresa ao CNPJ ativo.",
    titulo: "Abrir empresa",
    cta: "Abrir minha empresa",
    passos: [
      ["Conversa inicial", "Entendemos o que você vai vender ou fazer e onde."],
      ["Tipo de empresa e regime de impostos", "Comparamos MEI, Simples Nacional e Lucro Presumido para o seu caso."],
      ["CNPJ, inscrições e alvarás", "A MCont cuida dos registros. Você só assina."],
      ["Empresa funcionando", "Primeiras guias, nota fiscal e calendário de obrigações."],
    ],
  },
  {
    id: "trocar",
    aba: "Quero trocar de contador",
    resumo: "A gente cuida da transição.",
    titulo: "Trocar de contador",
    cta: "Quero trocar de contador",
    passos: [
      ["Diagnóstico", "Revisamos impostos, folha e pendências da empresa."],
      ["Transição", "Pedimos ao escritório anterior os documentos e arquivos."],
      ["Acerto de pendências", "O que estiver atrasado entra num plano com prazos."],
      ["Rotina em dia", "Você acompanha tudo com a equipe da MCont."],
    ],
  },
  {
    id: "mei",
    aba: "Sou MEI",
    resumo: "Ou MEI Caminhoneiro.",
    titulo: "Sou MEI",
    cta: "Quero ajuda com meu MEI",
    passos: [
      ["Situação do CNPJ", "Conferimos DAS em atraso e a declaração anual."],
      ["DAS em dia", "Guia todo mês, sem esquecer o vencimento."],
      ["Limite de faturamento", "Avisamos antes de passar do limite do MEI."],
      ["Hora de crescer", "Quando fizer sentido, ajudamos a virar microempresa."],
    ],
  },
] as const;

export const fotosHero = [
  "[FOTO DA EQUIPE NO ESCRITÓRIO]",
  "[FOTO DE ATENDIMENTO A CLIENTE]",
  "[FOTO DA UNIDADE DE JACI]",
];

type Depoimento = { texto: string; nome: string; empresa: string; cidade?: string; nota: number };

/**
 * Depoimentos REAIS de clientes, com autorização para publicar nome e empresa.
 * "nota" é de 1 a 5 (estrelas); "cidade" é opcional.
 * Se a lista ficar vazia, a seção de depoimentos some do site.
 */
export const depoimentos: Depoimento[] = [
  { texto: "Excelente escritório! Sempre que preciso de alguma coisa, sou muito bem atendido. Equipe muito competente e atenciosa.", nome: "Rafael Martins", empresa: "Martins Engenharia", nota: 5 },
  { texto: "Já tive experiências com outros escritórios de contabilidade, mas o atendimento da Mcont é diferenciado. Sempre tiram minhas dúvidas com muita paciência.", nome: "Juliana Ferreira", empresa: "Essenza Estética", nota: 5 },
  { texto: "Pessoal de confiança, cumprem os prazos e resolvem tudo com muita agilidade. Recomendo demais!", nome: "Bruno Moreira", empresa: "BM Transportes", nota: 5 },
  { texto: "Sou cliente da Mcont há alguns anos e só tenho elogios. Nunca tive problemas e sempre pude contar com a equipe.", nome: "André Ribeiro", empresa: "Ribeiro Odontologia", nota: 5 },
  { texto: "Quando abri minha empresa, não entendia praticamente nada de contabilidade. O pessoal da Mcont me ajudou muito desde o início. Sou muito grata por isso!", nome: "Patrícia Mendes", empresa: "Studio Amora", nota: 5 },
  { texto: "Atendimento rápido, pessoal educado e serviço de qualidade. Estamos muito satisfeitos com a parceria.", nome: "Lucas Carvalho", empresa: "Carvalho Distribuidora", nota: 5 },
  { texto: "Uma das melhores decisões que tomei para minha empresa foi mudar de contabilidade. Hoje tenho muito mais tranquilidade.", nome: "Marcelo Nogueira", empresa: "Nogueira Construções", nota: 5 },
  { texto: "Gosto muito do atendimento deles. Sempre que mando uma mensagem, sou atendida e consigo resolver o que preciso. Nota 10!", nome: "Daniela Costa", empresa: "Vivace Moda", nota: 5 },
  { texto: "Contabilidade séria, organizada e comprometida. Dá para perceber que gostam do que fazem.", nome: "Felipe Barbosa", empresa: "FB Soluções Industriais", nota: 5 },
  { texto: "Só tenho a agradecer pelo cuidado que a equipe tem com a minha empresa. São profissionais excelentes e pessoas muito queridas!", nome: "Renata Almeida", empresa: "Almeida Interiores", nota: 5 },
];

export const equipe = [
  { nome: "Ricardo Almeida", depto: "Fiscal", cor: "var(--color-depto-fiscal)", foto: "/imagens/equipe-fiscal.webp" as string | null },
  { nome: "Helena Martins", depto: "Contábil", cor: "var(--color-depto-contabil)", foto: "/imagens/equipe-contabil.webp" as string | null },
  { nome: "Juliana Souza", depto: "Pessoal", cor: "var(--color-depto-pessoal)", foto: "/imagens/equipe-pessoal.webp" as string | null },
  { nome: "Felipe Rocha", depto: "Societário", cor: "var(--color-depto-societario)", foto: "/imagens/equipe-societario.webp" as string | null },
];

export const conteudos = [
  {
    editoria: "Departamento pessoal",
    capaTitulo: "Escala 6x1:",
    capaDestaque: "o que muda para sua empresa",
    titulo: "Entenda a escala 6x1",
    resumo: "Vídeo e resumo para quem tem funcionários.",
    fundo: "noite",
    imagem: "conteudoEscala",
    href: "#conteudos",
  },
  {
    editoria: "Notícia em pauta",
    capaTitulo: "É MEI e tem",
    capaDestaque: "dívidas?",
    titulo: "Proposta de perdão de dívidas do MEI",
    resumo: "O que já foi aprovado e o que ainda depende do Congresso.",
    fundo: "marinho",
    imagem: "conteudoMei",
    href: "#conteudos",
  },
  {
    editoria: "Eventos",
    capaTitulo: "A Arte de",
    capaDestaque: "Fazer Negócios",
    titulo: "Lançamento nacional do livro",
    resumo: "[Resumo do lançamento e participação da MCont]",
    fundo: "ardosia",
    imagem: "conteudoEvento",
    href: "#conteudos",
  },
] as const;
