import { CalculadoraRpa } from "@/components/calculadora/calculadora-rpa";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS, formatarReais } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de RPA ${TABELAS.ano}`,
  descricao: `Calcule grátis o RPA do autônomo com INSS de 11%, IRRF de ${TABELAS.ano}, ISS e SEST/SENAT, do bruto para o líquido ou do líquido para o bruto.`,
  caminho: "/calculadora-rpa/",
});

const regras = [
  {
    titulo: "INSS de 11%",
    texto: `A empresa retém 11% do valor do serviço, limitado ao teto de ${formatarReais(TABELAS.tetoInss)}. O desconto máximo é de ${formatarReais(TABELAS.tetoInss * TABELAS.inssContribuinteIndividual)}.`,
  },
  {
    titulo: "Imposto de Renda",
    texto: "Mesma tabela mensal do salário, com dedução do INSS e dos dependentes ou o desconto simplificado. Até R$ 5 mil, a Lei 15.270/2025 zera o imposto.",
  },
  {
    titulo: "Transportadores",
    texto: "No frete de cargas, o INSS incide sobre 20% do valor e o IR sobre 10%. No transporte de passageiros, o IR incide sobre 60%. Há ainda 2,5% de SEST/SENAT.",
  },
  {
    titulo: "ISS",
    texto: "Quando o município exige, a empresa retém o ISS do autônomo, com alíquota de 2% a 5% conforme a lei local.",
  },
  {
    titulo: "Custo da empresa",
    texto: "Fora do Simples (e no anexo IV), a empresa paga mais 20% de INSS sobre o RPA, sem teto. Nos anexos I, II, III e V, isso já está no DAS.",
  },
  {
    titulo: "Do líquido para o bruto",
    texto: "Combinou um valor líquido com o autônomo? Escolha “Líquido desejado” e a calculadora encontra o valor bruto do recibo.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-rpa/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque={`RPA ${TABELAS.ano}.`}
      descricao="Calcule o Recibo de Pagamento a Autônomo: descontos de INSS, IR, ISS e SEST/SENAT, o valor líquido e o custo para a empresa."
      selos={[`Tabelas ${TABELAS.ano}`, "INSS 11%", "Cálculo reverso"]}
      regras={regras}
      aviso={`Cálculo de referência com as tabelas vigentes em ${TABELAS.ano}. O RPA também precisa ser informado no eSocial (evento S-1200) e na EFD-Reinf.`}
      chamada={{
        titulo: "Contrata autônomos",
        destaque: "com frequência?",
        texto: "A gente emite os RPAs, envia o eSocial e a EFD-Reinf e cuida das guias de INSS e IR da sua empresa.",
        mensagem: "Olá! Usei a calculadora de RPA no site da MCont e quero ajuda com pagamentos a autônomos.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraRpa />
    </PaginaFerramenta>
  );
}
