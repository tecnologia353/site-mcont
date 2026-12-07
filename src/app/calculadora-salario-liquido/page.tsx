import { CalculadoraSalarioLiquido } from "@/components/calculadora/calculadora-salario-liquido";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS, formatarReais } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de salário líquido ${TABELAS.ano}`,
  descricao: `Calcule grátis o salário líquido com as tabelas de INSS e IRRF de ${TABELAS.ano}, a isenção do IR até R$ 5 mil (Lei 15.270/2025), dependentes e vale-transporte.`,
  caminho: "/calculadora-salario-liquido/",
});

const regras = [
  {
    titulo: "INSS progressivo",
    texto: `O desconto é calculado faixa por faixa, de 7,5% a 14%, até o teto de ${formatarReais(TABELAS.tetoInss)}. Acima dele, o valor não aumenta.`,
  },
  {
    titulo: "Base do Imposto de Renda",
    texto: `Do salário bruto saem as deduções legais (INSS, ${formatarReais(TABELAS.deducaoDependente)} por dependente e pensão) ou o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}, o que for melhor para você.`,
  },
  {
    titulo: "Isenção até R$ 5 mil",
    texto: "Pela Lei 15.270/2025, quem ganha até R$ 5.000,00 por mês fica isento. Entre R$ 5.000,01 e R$ 7.350,00 o imposto tem uma redução que diminui conforme o salário aumenta.",
  },
  {
    titulo: "Vale-transporte",
    texto: "A empresa pode descontar até 6% do salário bruto. Se o custo das passagens for menor, o desconto fica limitado a esse valor.",
  },
  {
    titulo: "FGTS não é desconto",
    texto: "Os 8% de FGTS são depositados pela empresa numa conta em seu nome e não saem do salário líquido.",
  },
  {
    titulo: "O que fica de fora",
    texto: "Horas extras, adicionais, faltas e benefícios mudam o valor do mês. Para esses casos, fale com o departamento pessoal.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-salario-liquido/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque={`salário líquido ${TABELAS.ano}.`}
      descricao="Informe o salário bruto e veja quanto cai na conta, com os descontos de INSS e Imposto de Renda já pelas regras de 2026."
      selos={[`Tabelas ${TABELAS.ano}`, "Lei 15.270/2025", "Grátis e sem cadastro"]}
      regras={regras}
      aviso={`Cálculo de referência com as tabelas de INSS (Portaria Interministerial MPS/MF nº 13/2026) e IRRF (Receita Federal) vigentes em ${TABELAS.ano}. O valor exato do holerite depende dos eventos do mês.`}
      chamada={{
        titulo: "Quer a folha da sua empresa",
        destaque: "sem erro e no prazo?",
        texto: "Holerites, eSocial, férias e rescisões com quem conhece a sua empresa.",
        mensagem: "Olá! Usei a calculadora de salário líquido no site da MCont e quero falar com o departamento pessoal.",
        botao: "Falar com o DP",
      }}
    >
      <CalculadoraSalarioLiquido />
    </PaginaFerramenta>
  );
}
