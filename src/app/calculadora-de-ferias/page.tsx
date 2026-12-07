import { CalculadoraFerias } from "@/components/calculadora/calculadora-ferias";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de férias ${TABELAS.ano}`,
  descricao: `Calcule grátis as férias com 1/3, abono pecuniário, adiantamento do 13º e descontos de INSS e IR de ${TABELAS.ano}, já com a isenção até R$ 5 mil.`,
  caminho: "/calculadora-de-ferias/",
});

const regras = [
  {
    titulo: "Dias de direito",
    texto: "São 30 dias a cada 12 meses de trabalho. Faltas injustificadas reduzem o período: 24 dias com 6 a 14 faltas, 18 com 15 a 23 e 12 com 24 a 32 (art. 130 da CLT).",
  },
  {
    titulo: "1/3 constitucional",
    texto: "Além do salário dos dias de descanso, o empregado recebe um terço a mais. As médias de horas extras e adicionais entram na base.",
  },
  {
    titulo: "Abono pecuniário",
    texto: "O empregado pode vender até 1/3 das férias. O abono e o seu 1/3 não têm INSS nem Imposto de Renda.",
  },
  {
    titulo: "Adiantamento do 13º",
    texto: "Se pedir em janeiro, o empregado recebe metade do 13º junto com as férias. O desconto de INSS e IR fica para dezembro.",
  },
  {
    titulo: "Descontos",
    texto: "INSS e IR incidem sobre férias + 1/3. O IR é calculado separado do salário do mês, com a redução da Lei 15.270/2025.",
  },
  {
    titulo: "Prazo de pagamento",
    texto: "As férias são pagas até 2 dias antes do início do descanso (art. 145 da CLT). Pagar depois obriga a pagar em dobro.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-de-ferias/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque={`férias ${TABELAS.ano}.`}
      descricao="Informe o salário, as médias e os dias de descanso e veja o recibo de férias com 1/3, abono, adiantamento do 13º e os descontos."
      selos={[`Tabelas ${TABELAS.ano}`, "CLT, arts. 129 a 145", "Abono pecuniário"]}
      regras={regras}
      aviso={`Cálculo de referência com as tabelas de INSS e IRRF vigentes em ${TABELAS.ano}. Convenções coletivas podem garantir valores maiores.`}
      chamada={{
        titulo: "Férias da equipe",
        destaque: "sem dor de cabeça.",
        texto: "A MCont cuida da programação, do aviso, do recibo e do eSocial das férias dos seus empregados.",
        mensagem: "Olá! Usei a calculadora de férias no site da MCont e quero ajuda com o departamento pessoal.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraFerias />
    </PaginaFerramenta>
  );
}
