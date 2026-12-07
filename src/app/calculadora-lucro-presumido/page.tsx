import { CalculadoraLucroPresumido } from "@/components/calculadora/calculadora-lucro-presumido";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora do Lucro Presumido 2026",
  descricao:
    "Calcule grátis o IRPJ, a CSLL, o PIS e a Cofins do trimestre no Lucro Presumido, com o acréscimo de 10% (LC 224/2025) e de 20% em 2027 (LC 239/2026) para receitas acima de R$ 5 milhões.",
  caminho: "/calculadora-lucro-presumido/",
});

const regras = [
  {
    titulo: "Lucro presumido",
    texto: "O IRPJ e a CSLL não saem do lucro contábil, e sim de um percentual do faturamento: 8% no comércio, 32% nos serviços, entre outros.",
  },
  {
    titulo: "Apuração trimestral",
    texto: "IRPJ e CSLL são apurados por trimestre e pagos até o último dia útil do mês seguinte, em cota única ou em até três cotas.",
  },
  {
    titulo: "Acréscimo de 2026",
    texto: "A LC 224/2025 aumentou em 10% os percentuais de presunção sobre a receita acima de R$ 5 milhões no ano. Na CSLL, só a partir de abril.",
  },
  {
    titulo: "Limite por trimestre",
    texto: "O limite é de R$ 1,25 milhão por trimestre. O que não for usado passa para os trimestres seguintes do mesmo ano.",
  },
  {
    titulo: "Acréscimo de 2027",
    texto: "A LC 239/2026 sobe o acréscimo para 20%. No IRPJ, desde janeiro; na CSLL, a partir de março de 2027.",
  },
  {
    titulo: "PIS e Cofins",
    texto: "No Lucro Presumido, são cumulativos: 0,65% e 3% sobre o faturamento, todo mês, sem direito a créditos.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-lucro-presumido/"
      area="Societário e tributário"
      titulo="Calculadora do"
      destaque="Lucro Presumido."
      descricao="Informe o faturamento do trimestre e veja o IRPJ, a CSLL, o PIS e a Cofins, com o acréscimo na presunção para empresas que faturam mais de R$ 5 milhões por ano."
      selos={["LC 224/2025", "LC 239/2026", "IRPJ e CSLL"]}
      regras={regras}
      aviso="Estimativa com base na LC 224/2025, na LC 239/2026 e na legislação do IRPJ e da CSLL. O acréscimo é questionado no STF. ICMS, IPI, INSS sobre a folha, retenções e regimes monofásicos não entram nesta simulação."
      chamada={{
        titulo: "Lucro Presumido ainda",
        destaque: "compensa para você?",
        texto: "A MCont compara Simples, Lucro Presumido e Lucro Real com os números da sua empresa e mostra o regime mais barato.",
        mensagem: "Olá! Usei a calculadora do Lucro Presumido no site da MCont e quero um planejamento tributário.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraLucroPresumido />
    </PaginaFerramenta>
  );
}
