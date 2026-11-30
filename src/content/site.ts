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
  whatsapp: "[(17) 0000-0000]",
  instagram: "@mcontcontabil",
  instagramUrl: "https://www.instagram.com/mcontcontabil/",
  cnpj: "[00.000.000/0001-00]",
  crc: "[número]",
  areaClienteUrl: "#contato",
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

export const navegacao = [
  { rotulo: "Serviços", href: "#servicos" },
  { rotulo: "Como começar", href: "#comecar" },
  { rotulo: "Equipe", href: "#equipe" },
  { rotulo: "Conteúdos", href: "#conteudos" },
  { rotulo: "Unidades", href: "#contato" },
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

export const depoimentos = [
  { texto: "[Depoimento real de cliente, tirado do destaque Feedbacks]", autor: "[Nome · Empresa]" },
  { texto: "[Segundo depoimento: por exemplo, um MEI caminhoneiro]", autor: "[Nome · Cidade]" },
  { texto: "[Terceiro depoimento: empresa atendida em Jaci]", autor: "[Nome · Empresa]" },
  { texto: "[Quarto depoimento: empresa com funcionários]", autor: "[Nome · Empresa · Cidade]" },
];

export const equipe = [
  { nome: "[Nome]", depto: "Fiscal", cor: "var(--color-depto-fiscal)" },
  { nome: "[Nome]", depto: "Contábil", cor: "var(--color-depto-contabil)" },
  { nome: "[Nome]", depto: "Pessoal", cor: "var(--color-depto-pessoal)" },
  { nome: "[Nome]", depto: "Societário", cor: "var(--color-depto-societario)" },
];

export const conteudos = [
  {
    editoria: "Departamento pessoal",
    capaTitulo: "Escala 6x1:",
    capaDestaque: "o que muda para sua empresa",
    titulo: "Entenda a escala 6x1",
    resumo: "Vídeo e resumo para quem tem funcionários.",
    fundo: "noite",
    href: "#conteudos",
  },
  {
    editoria: "Notícia em pauta",
    capaTitulo: "É MEI e tem",
    capaDestaque: "dívidas?",
    titulo: "Proposta de perdão de dívidas do MEI",
    resumo: "O que já foi aprovado e o que ainda depende do Congresso.",
    fundo: "marinho",
    href: "#conteudos",
  },
  {
    editoria: "Eventos",
    capaTitulo: "A Arte de",
    capaDestaque: "Fazer Negócios",
    titulo: "Lançamento nacional do livro",
    resumo: "[Resumo do lançamento e participação da MCont]",
    fundo: "ardosia",
    href: "#conteudos",
  },
] as const;

export const radio = {
  titulo: "A MCont também fala no rádio",
  texto: "Participações na rádio FM e eventos para empresários da região. [Programa, dia e horário]",
};
