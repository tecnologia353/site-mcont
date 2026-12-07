import { CalculadoraJornada } from "@/components/calculadora/calculadora-jornada";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora de jornada diurna e noturna",
  descricao:
    "Calcule grátis as horas diurnas e noturnas da jornada de trabalho, com hora noturna reduzida (CLT, art. 73) e prorrogação pela Súmula 60 do TST.",
  caminho: "/calculadora-de-jornada/",
});

const regras = [
  {
    titulo: "Horário noturno",
    texto: "Das 22h às 5h (CLT, art. 73, § 2º). Cada hora noturna vale 52min30s, então o tempo noturno é multiplicado por 1,142857 (art. 73, § 1º).",
  },
  {
    titulo: "Prorrogação após as 5h",
    texto: "Com a prorrogação ligada, todo o trabalho depois da meia-noite conta como noturno, inclusive depois das 5h (Súmula 60, II, do TST).",
  },
  {
    titulo: "Virada do dia",
    texto: "Horários antes das 6h são tratados como madrugada do dia seguinte. Se uma marcação for menor que a anterior, a calculadora entende que virou o dia.",
  },
  {
    titulo: "Diurnas e total",
    texto: "Diurnas = tempo trabalhado − tempo noturno de relógio. Total = diurnas + noturnas já convertidas.",
  },
  {
    titulo: "Sem intervalo",
    texto: "Deixe as marcações de refeição em branco, ou preencha o retorno igual à saída. O dia só é calculado com entrada e saída.",
  },
  {
    titulo: "Total do mês",
    texto: "Referência de total da semana × 5. Para a folha, considere as semanas e os DSR reais do mês.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-de-jornada/"
      area="Departamento pessoal"
      titulo="Calculadora de jornada"
      destaque="diurna e noturna."
      descricao="Informe entrada, intervalo e saída de cada dia. As horas noturnas (22h às 5h) já saem convertidas pela hora reduzida de 52min30s, e os totais da semana e do mês atualizam na hora."
      selos={["CLT, art. 73", "Súmula 60 do TST", "Grátis e sem cadastro"]}
      regras={regras}
      aviso="Cálculo de referência conforme CLT, art. 73, e Súmula 60 do TST. Convenções coletivas podem prever regras diferentes."
      chamada={{
        titulo: "Tem equipe no turno da noite?",
        destaque: "A gente cuida da folha.",
        texto: "Adicional noturno, escalas, banco de horas e eSocial com quem conhece a sua empresa.",
        mensagem: "Olá! Usei a calculadora de jornada no site da MCont e quero falar com o departamento pessoal.",
        botao: "Falar com o DP",
      }}
    >
      <CalculadoraJornada />
    </PaginaFerramenta>
  );
}
