import { CalculadoraIntermitente } from "@/components/calculadora/calculadora-intermitente";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora de salário intermitente 2026",
  descricao:
    "Calcule grátis o pagamento do trabalhador intermitente: remuneração por hora ou dia, DSR, férias com 1/3, 13º proporcional, INSS, IR e FGTS, com as tabelas de 2026.",
  caminho: "/calculadora-intermitente/",
});

const regras = [
  {
    titulo: "Contrato intermitente",
    texto: "O empregado é convocado quando há trabalho, com pelo menos 3 dias de antecedência, e recebe só pelas horas ou dias trabalhados.",
  },
  {
    titulo: "Valor mínimo",
    texto: "A hora não pode ser menor que a do salário mínimo (R$ 1.621 ÷ 220) nem que a dos colegas na mesma função.",
  },
  {
    titulo: "Pagamento na hora",
    texto: "No fim de cada período de serviço, a empresa paga remuneração, DSR, adicionais, férias com 1/3 e 13º proporcionais.",
  },
  {
    titulo: "Férias",
    texto: "A cada 12 meses, o empregado tem um mês sem convocações. Ele não recebe nesse mês, porque já recebeu as férias aos poucos.",
  },
  {
    titulo: "FGTS e INSS",
    texto: "A empresa deposita 8% de FGTS e recolhe o INSS sobre o total do mês. Abaixo do salário mínimo, o empregado pode completar o INSS.",
  },
  {
    titulo: "Recusa e multa",
    texto: "O empregado tem 1 dia útil para responder; o silêncio é recusa. Quem aceitar e faltar sem motivo paga multa de 50% do valor combinado.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-intermitente/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque="salário intermitente."
      descricao="Informe o valor da hora ou da diária e o tempo trabalhado e veja o recibo completo: remuneração, DSR, férias, 13º, INSS, IR e FGTS."
      selos={["CLT, art. 452-A", "Tabelas 2026"]}
      regras={regras}
      aviso="Estimativa com as tabelas de INSS e IR de 2026. Convenções coletivas podem prever outros adicionais ou pisos maiores que o salário mínimo."
      chamada={{
        titulo: "Contratos intermitentes",
        destaque: "sem dor de cabeça.",
        texto: "A MCont cuida das convocações, recibos, eSocial e encargos dos seus intermitentes.",
        mensagem: "Olá! Usei a calculadora de salário intermitente no site da MCont e quero ajuda com a folha.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraIntermitente />
    </PaginaFerramenta>
  );
}
