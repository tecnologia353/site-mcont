import { CalculadoraProLabore } from "@/components/calculadora/calculadora-pro-labore";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS, formatarReais } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de pró-labore ${TABELAS.ano}`,
  descricao: `Calcule grátis o pró-labore líquido do sócio com INSS de 11% e IRRF de ${TABELAS.ano}, a isenção até R$ 5 mil (Lei 15.270/2025) e o custo para a empresa.`,
  caminho: "/calculadora-pro-labore/",
});

const regras = [
  {
    titulo: "INSS de 11%",
    texto: `O sócio contribui como contribuinte individual: 11% sobre o pró-labore, limitado ao teto de ${formatarReais(TABELAS.tetoInss)}. O desconto máximo é de ${formatarReais(TABELAS.tetoInss * TABELAS.inssContribuinteIndividual)}.`,
  },
  {
    titulo: "Imposto de Renda",
    texto: `Mesma tabela do salário: do bruto saem INSS, ${formatarReais(TABELAS.deducaoDependente)} por dependente e pensão, ou o desconto simplificado de ${formatarReais(TABELAS.descontoSimplificado)}, o que for melhor.`,
  },
  {
    titulo: "Isenção até R$ 5 mil",
    texto: "A redução da Lei 15.270/2025 também vale para o pró-labore: até R$ 5.000,00 não há imposto, e até R$ 7.350,00 ele é reduzido.",
  },
  {
    titulo: "Contribuição da empresa",
    texto: "No Lucro Presumido, no Lucro Real e no anexo IV do Simples, a empresa paga mais 20% de INSS patronal. Nos anexos I, II, III e V, ele já está no DAS.",
  },
  {
    titulo: "Sem FGTS e sem 13º",
    texto: "Pró-labore não é salário: não tem FGTS, férias nem 13º. É a remuneração do sócio pelo trabalho na empresa.",
  },
  {
    titulo: "Pró-labore e lucros",
    texto: "Lucros distribuídos seguem regras próprias. Definir quanto vai em pró-labore e quanto em lucros muda os impostos: vale planejar com o contador.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-pro-labore/"
      area="Societário e tributário"
      titulo="Calculadora de"
      destaque={`pró-labore ${TABELAS.ano}.`}
      descricao="Informe o pró-labore bruto do sócio e veja o valor líquido, os descontos de INSS e Imposto de Renda e quanto ele custa para a empresa."
      selos={[`Tabelas ${TABELAS.ano}`, "INSS 11%", "Lei 15.270/2025"]}
      regras={regras}
      aviso={`Cálculo de referência com as tabelas de INSS e IRRF vigentes em ${TABELAS.ano}. O melhor valor de pró-labore depende do regime tributário e do Fator R da empresa.`}
      chamada={{
        titulo: "Qual o pró-labore ideal",
        destaque: "para a sua empresa?",
        texto: "No Simples, o pró-labore pode mudar o anexo pelo Fator R. A gente calcula o melhor equilíbrio entre pró-labore e lucros.",
        mensagem: "Olá! Usei a calculadora de pró-labore no site da MCont e quero ajuda para definir o valor ideal.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraProLabore />
    </PaginaFerramenta>
  );
}
