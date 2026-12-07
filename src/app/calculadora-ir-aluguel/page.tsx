import { CalculadoraIrAluguel } from "@/components/calculadora/calculadora-ir-aluguel";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS, formatarReais } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de IR sobre aluguel ${TABELAS.ano}`,
  descricao: `Calcule grátis o Imposto de Renda retido sobre o aluguel pago por empresa a pessoa física em ${TABELAS.ano}, com despesas dedutíveis e a isenção até R$ 5 mil.`,
  caminho: "/calculadora-ir-aluguel/",
});

const regras = [
  {
    titulo: "Quem retém",
    texto: "Quando o inquilino é uma empresa e o dono é pessoa física, a empresa desconta o IR do aluguel e recolhe em DARF (código 3208).",
  },
  {
    titulo: "O que pode deduzir",
    texto: "Taxa de administração, IPTU e condomínio, quando pagos pelo proprietário, saem da base antes do cálculo do imposto.",
  },
  {
    titulo: "Dependentes ou simplificado",
    texto: `Vale o mais vantajoso: ${formatarReais(TABELAS.deducaoDependente)} por dependente ou o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}.`,
  },
  {
    titulo: "Isenção até R$ 5 mil",
    texto: "Com a Lei 15.270/2025, rendimentos de até R$ 5.000,00 no mês ficam sem imposto, e até R$ 7.350,00 o imposto é reduzido.",
  },
  {
    titulo: "Imóvel com mais donos",
    texto: "Com dois ou mais proprietários, o IR é calculado separado para cada um, sobre a sua parte do aluguel.",
  },
  {
    titulo: "Inquilino pessoa física",
    texto: "Se o inquilino for pessoa física, não há retenção: o proprietário recolhe o IR pelo carnê-leão.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-ir-aluguel/"
      area="Imposto de Renda"
      titulo="Calculadora de IR"
      destaque={`sobre aluguel ${TABELAS.ano}.`}
      descricao="Calcule quanto a empresa inquilina deve reter de Imposto de Renda do aluguel e quanto chega ao proprietário."
      selos={[`Tabela ${TABELAS.ano}`, "DARF 3208", "Lei 15.270/2025"]}
      regras={regras}
      aviso={`Cálculo de referência com a tabela mensal do IRRF vigente em ${TABELAS.ano}. O imposto retido é antecipação: o valor final é apurado na declaração anual.`}
      chamada={{
        titulo: "Aluga imóveis",
        destaque: "para empresas?",
        texto: "A MCont ajuda proprietários e empresas inquilinas com a retenção, a EFD-Reinf e a declaração do Imposto de Renda.",
        mensagem: "Olá! Usei a calculadora de IR sobre aluguel no site da MCont e quero tirar uma dúvida.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraIrAluguel />
    </PaginaFerramenta>
  );
}
