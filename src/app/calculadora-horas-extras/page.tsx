import { CalculadoraHorasExtras } from "@/components/calculadora/calculadora-horas-extras";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora de horas extras",
  descricao: "Calcule grátis as horas extras de 50% e 100%, o adicional noturno com hora reduzida e o reflexo no DSR a partir do salário e das horas do mês.",
  caminho: "/calculadora-horas-extras/",
});

const regras = [
  {
    titulo: "Valor da hora",
    texto: "O salário é dividido pelo divisor da jornada: 220 para 44 horas semanais, 200 para 40 horas e 180 para 36 horas.",
  },
  {
    titulo: "Adicional de 50%",
    texto: "A hora extra vale pelo menos 50% a mais que a hora normal (art. 7º, XVI, da Constituição). Convenções coletivas podem prever mais.",
  },
  {
    titulo: "Domingos e feriados",
    texto: "Trabalho em domingo ou feriado sem folga compensatória é pago em dobro, com adicional de 100%.",
  },
  {
    titulo: "Adicional noturno",
    texto: "Entre 22h e 5h, a hora vale 20% a mais e dura 52min30s. Por isso, 7 horas no relógio contam como 8 horas noturnas.",
  },
  {
    titulo: "Reflexo no DSR",
    texto: "Horas extras e adicional noturno habituais aumentam o descanso semanal: o total ÷ dias úteis × domingos e feriados (Súmula 172 do TST).",
  },
  {
    titulo: "Limite diário",
    texto: "A CLT permite até 2 horas extras por dia (art. 59). Acima disso, só em casos de necessidade imperiosa, com comunicação.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-horas-extras/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque="horas extras."
      descricao="Informe o salário e as horas do mês e veja o valor das horas extras, do adicional noturno e do reflexo no descanso semanal remunerado."
      selos={["CLT, arts. 59 e 73", "Hora noturna reduzida", "Reflexo no DSR"]}
      regras={regras}
      aviso="Cálculo de referência. Convenções e acordos coletivos podem prever adicionais maiores, banco de horas ou outro divisor."
      chamada={{
        titulo: "Muitas horas extras",
        destaque: "todo mês?",
        texto: "A gente revisa a jornada, o banco de horas e a folha da sua empresa para evitar passivo trabalhista.",
        mensagem: "Olá! Usei a calculadora de horas extras no site da MCont e quero ajuda com a jornada da equipe.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraHorasExtras />
    </PaginaFerramenta>
  );
}
