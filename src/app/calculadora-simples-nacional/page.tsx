import { CalculadoraSimplesNacional } from "@/components/calculadora/calculadora-simples-nacional";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora do Simples Nacional",
  descricao: "Calcule grátis o DAS do Simples Nacional pelos anexos I a V, com alíquota efetiva, tributos da guia, Fator R, início de atividade e os limites de R$ 3,6 e R$ 4,8 milhões.",
  caminho: "/calculadora-simples-nacional/",
});

const regras = [
  {
    titulo: "Alíquota efetiva",
    texto: "A faixa vem da receita dos últimos 12 meses (RBT12). A alíquota nominal menos a parcela a deduzir dá a alíquota efetiva, aplicada sobre o faturamento do mês.",
  },
  {
    titulo: "Cinco anexos",
    texto: "Comércio vai no anexo I, indústria no II e serviços nos anexos III, IV ou V, conforme o CNAE. Cada atividade é calculada no seu anexo.",
  },
  {
    titulo: "Fator R",
    texto: "Para vários serviços, se a folha de 12 meses (com pró-labore) for 28% ou mais da receita, a empresa sai do anexo V e vai para o III, bem mais barato.",
  },
  {
    titulo: "Início de atividade",
    texto: "Com menos de 12 meses, o RBT12 é proporcional: no 1º mês, a receita do mês × 12; depois, a média dos meses anteriores × 12.",
  },
  {
    titulo: "Sublimite de R$ 3,6 milhões",
    texto: "Acima dele, o ICMS e o ISS saem do DAS. Se o excesso for de até 20%, o efeito só vale em janeiro do ano seguinte.",
  },
  {
    titulo: "Limite de R$ 4,8 milhões",
    texto: "Acima do limite, a empresa é excluída do Simples. Até 20% de excesso, a exclusão vale no ano seguinte; acima disso, no mês seguinte.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-simples-nacional/"
      area="Societário e tributário"
      titulo="Calculadora do"
      destaque="Simples Nacional."
      descricao="Informe o faturamento do mês e dos últimos 12 meses e veja o DAS, a alíquota efetiva, os tributos da guia, o Fator R e a distância dos limites."
      selos={["LC 123/2006", "Anexos I a V", "Fator R"]}
      regras={regras}
      aviso="Estimativa com as tabelas da LC 123/2006 (redação da LC 155/2016). Substituição tributária, produtos monofásicos, exportações e retenções reduzem o DAS e não entram nesta simulação."
      chamada={{
        titulo: "Será que o Simples",
        destaque: "é o melhor regime?",
        texto: "A MCont compara Simples, Lucro Presumido e Lucro Real com os números da sua empresa e planeja o Fator R.",
        mensagem: "Olá! Usei a calculadora do Simples Nacional no site da MCont e quero um planejamento tributário.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraSimplesNacional />
    </PaginaFerramenta>
  );
}
