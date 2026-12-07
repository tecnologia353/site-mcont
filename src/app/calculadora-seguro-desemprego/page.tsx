import { CalculadoraSeguroDesemprego } from "@/components/calculadora/calculadora-seguro-desemprego";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { formatarReais } from "@/lib/folha";
import { SEGURO } from "@/lib/seguro-desemprego";

export const metadata = metadadosPagina({
  titulo: `Calculadora de seguro-desemprego ${SEGURO.ano}`,
  descricao: `Calcule grátis o valor e o número de parcelas do seguro-desemprego ${SEGURO.ano}, com a tabela nova, o piso de ${formatarReais(SEGURO.piso)} e o teto de ${formatarReais(SEGURO.teto)}.`,
  caminho: "/calculadora-seguro-desemprego/",
});

const regras = [
  {
    titulo: "Média dos 3 salários",
    texto: "O valor parte da média dos três últimos salários antes da demissão. Quem trabalhou menos tempo usa a média dos meses que tiver.",
  },
  {
    titulo: "Três faixas",
    texto: `Até ${formatarReais(SEGURO.faixa1Ate)}, a parcela é 80% da média. Na faixa seguinte, cresce mais devagar, até o teto de ${formatarReais(SEGURO.teto)}.`,
  },
  {
    titulo: "Piso do salário mínimo",
    texto: `Nenhuma parcela é menor que o salário mínimo de ${SEGURO.ano}, ${formatarReais(SEGURO.piso)}.`,
  },
  {
    titulo: "Número de parcelas",
    texto: "De 3 a 5 parcelas, conforme os meses trabalhados nos últimos 36 meses e quantas vezes você já pediu o benefício.",
  },
  {
    titulo: "Quem tem direito",
    texto: "Quem foi demitido sem justa causa e cumpre a carência: 12 meses na 1ª solicitação, 9 na 2ª e 6 a partir da 3ª.",
  },
  {
    titulo: "Como pedir",
    texto: "Do 7º ao 120º dia após a demissão, pela Carteira de Trabalho Digital, pelo gov.br ou em uma unidade do Sine.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-seguro-desemprego/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque={`seguro-desemprego ${SEGURO.ano}.`}
      descricao="Informe os últimos salários e o tempo de trabalho e veja quanto vale cada parcela e quantas parcelas você deve receber."
      selos={[`Tabela ${SEGURO.ano}`, `Teto ${formatarReais(SEGURO.teto)}`, "Lei 7.998/90"]}
      regras={regras}
      aviso={`Simulação com a tabela do seguro-desemprego vigente desde janeiro de ${SEGURO.ano}. O valor e o direito são confirmados pelo Ministério do Trabalho no pedido.`}
      chamada={{
        titulo: "Está demitindo",
        destaque: "um empregado?",
        texto: "A MCont calcula a rescisão, emite as guias e envia os eventos que liberam o seguro-desemprego e o FGTS.",
        mensagem: "Olá! Usei a calculadora de seguro-desemprego no site da MCont e quero ajuda com uma rescisão.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraSeguroDesemprego />
    </PaginaFerramenta>
  );
}
