import { CalculadoraCustoFuncionario } from "@/components/calculadora/calculadora-custo-funcionario";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de custo do funcionário ${TABELAS.ano}`,
  descricao: "Calcule grátis quanto custa um empregado CLT para a empresa: FGTS, INSS patronal, RAT, terceiros, provisões de 13º e férias e benefícios, por regime tributário.",
  caminho: "/calculadora-custo-funcionario/",
});

const regras = [
  {
    titulo: "FGTS de 8%",
    texto: "Todas as empresas depositam 8% do salário no FGTS do empregado, inclusive as do Simples Nacional. O valor não sai do salário dele.",
  },
  {
    titulo: "INSS patronal",
    texto: "No Lucro Presumido e no Real, a empresa paga 20% sobre a folha, mais RAT × FAP e terceiros. No Simples (anexos I, II, III e V), isso já está no DAS.",
  },
  {
    titulo: "RAT e FAP",
    texto: "O RAT é de 1%, 2% ou 3% conforme o risco da atividade. O FAP, de 0,5 a 2,0, aumenta ou reduz esse percentual pelo histórico de acidentes da empresa.",
  },
  {
    titulo: "Provisões",
    texto: "Todo mês, a empresa deve reservar 1/12 do 13º e 1/12 das férias com 1/3, com encargos. Sem essa reserva, dezembro e as férias pesam no caixa.",
  },
  {
    titulo: "Vale-transporte",
    texto: "O empregado paga até 6% do salário. O que passar disso é custo da empresa (Lei 7.418/85).",
  },
  {
    titulo: "Regime faz diferença",
    texto: "O mesmo empregado pode custar bem mais no Lucro Presumido do que no Simples. Compare os regimes antes de contratar.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-custo-funcionario/"
      area="Departamento pessoal"
      titulo="Quanto custa"
      destaque="um funcionário?"
      descricao="Informe o salário e os benefícios e veja o custo mensal e anual de um empregado CLT, com encargos e provisões no regime da sua empresa."
      selos={[`Encargos ${TABELAS.ano}`, "Simples, Presumido e Real", "Provisões"]}
      regras={regras}
      aviso="Estimativa de referência. O custo real depende da convenção coletiva, do FPAS e do FAP da empresa, de horas extras e da desoneração da folha, quando houver."
      chamada={{
        titulo: "Vai contratar?",
        destaque: "Planeje o custo antes.",
        texto: "A gente simula a contratação no seu regime e cuida da admissão, da folha e do eSocial do novo empregado.",
        mensagem: "Olá! Usei a calculadora de custo do funcionário no site da MCont e quero ajuda para contratar.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraCustoFuncionario />
    </PaginaFerramenta>
  );
}
