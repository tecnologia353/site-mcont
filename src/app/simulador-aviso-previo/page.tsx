import { CalculadoraAvisoPrevio } from "@/components/calculadora/calculadora-aviso-previo";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Simulador de aviso prévio",
  descricao: "Simule grátis o aviso prévio proporcional: dias trabalhados e indenizados, último dia de trabalho, data de saída na carteira, prazo de pagamento e data-base.",
  caminho: "/simulador-aviso-previo/",
});

const regras = [
  {
    titulo: "30 + 3 por ano",
    texto: "O aviso prévio é de 30 dias, mais 3 dias por ano completo de empresa, até o limite de 90 dias (Lei 12.506/2011).",
  },
  {
    titulo: "Contagem",
    texto: "Os dias do aviso começam a contar no dia seguinte à comunicação (Súmula 380 do TST).",
  },
  {
    titulo: "Redução da jornada",
    texto: "No aviso trabalhado dado pela empresa, o empregado sai 2 horas mais cedo todo dia ou para de trabalhar 7 dias antes (art. 488 da CLT).",
  },
  {
    titulo: "Projeção",
    texto: "O aviso indenizado conta como tempo de serviço. A data de saída na carteira é o fim do aviso, não o dia do afastamento (OJ 82 do TST).",
  },
  {
    titulo: "Data-base",
    texto: "Se o contrato terminar nos 30 dias antes do reajuste da categoria, a empresa paga mais um salário de indenização (Lei 7.238/84, art. 9º).",
  },
  {
    titulo: "Pedido de demissão",
    texto: "Quem pede demissão cumpre 30 dias, sem a proporcionalidade. Se não cumprir, a empresa pode descontar o valor do aviso.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/simulador-aviso-previo/"
      area="Departamento pessoal"
      titulo="Simulador de"
      destaque="aviso prévio."
      descricao="Informe a admissão e a data do aviso e veja quantos dias são devidos, o último dia de trabalho, a data de saída e o prazo para pagar a rescisão."
      selos={["Lei 12.506/2011", "Projeção do aviso", "Data-base"]}
      regras={regras}
      aviso="Simulação de referência. Feriados locais e regras da convenção coletiva podem alterar as datas. Use a calculadora de rescisão para ver os valores."
      chamada={{
        titulo: "Vai dar aviso prévio",
        destaque: "a um empregado?",
        texto: "A gente prepara a carta de aviso, acompanha o prazo e faz a rescisão completa com o eSocial.",
        mensagem: "Olá! Usei o simulador de aviso prévio no site da MCont e quero ajuda com um desligamento.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraAvisoPrevio />
    </PaginaFerramenta>
  );
}
