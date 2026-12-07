import { CalculadoraIrpfMinimo } from "@/components/calculadora/calculadora-irpf-minimo";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";

export const metadata = metadadosPagina({
  titulo: "Calculadora do IRPF mínimo e da tributação de dividendos",
  descricao:
    "Simule grátis o IRPF mínimo da Lei 15.270/2025 para rendas acima de R$ 600 mil, a retenção de 10% sobre dividendos acima de R$ 50 mil por mês e o redutor de 34%.",
  caminho: "/calculadora-irpf-minimo/",
});

const regras = [
  {
    titulo: "Retenção de 10%",
    texto: "Desde janeiro de 2026, dividendos acima de R$ 50 mil no mês, pagos por uma mesma empresa a um mesmo sócio, têm 10% retidos sobre o total.",
  },
  {
    titulo: "IRPF mínimo",
    texto: "Quem recebe mais de R$ 600 mil no ano, somando tudo, paga uma alíquota mínima que sobe de 0% a 10% até R$ 1,2 milhão.",
  },
  {
    titulo: "O que conta",
    texto: "Salários, pró-labore, dividendos, aluguéis, aplicações e rendimentos isentos. Poupança, LCI, LCA, FII, ganhos de capital e heranças ficam de fora.",
  },
  {
    titulo: "Descontos",
    texto: "Do IRPF mínimo saem o IR já devido na declaração, o IR exclusivo na fonte e a retenção de 10% sobre os dividendos.",
  },
  {
    titulo: "Redutor de 34%",
    texto: "Se o imposto da empresa somado ao do sócio passar de 34% do lucro, a diferença é devolvida. Protege quem já paga muito na empresa.",
  },
  {
    titulo: "Lucros até 2025",
    texto: "Lucros de até 2025 aprovados até 31/12/2025 e pagos até 2028, como previsto na aprovação, ficam livres da retenção e do IRPF mínimo.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-irpf-minimo/"
      area="Imposto de Renda"
      titulo="Calculadora do"
      destaque="IRPF mínimo."
      descricao="Informe os dividendos e a renda do ano e veja se você paga o IRPF mínimo, quanto as empresas retêm e quanto acerta na declaração de 2027."
      selos={["Lei 15.270/2025", "Declaração 2027"]}
      regras={regras}
      aviso="Simulação com a Lei 15.270/2025. A Receita Federal ainda pode detalhar o cálculo do redutor, principalmente para empresas do Simples Nacional e do Lucro Presumido."
      chamada={{
        titulo: "Dá para pagar menos",
        destaque: "sobre os dividendos?",
        texto: "A MCont planeja pró-labore, distribuição de lucros e o regime da empresa para reduzir o imposto do sócio dentro da lei.",
        mensagem: "Olá! Usei a calculadora do IRPF mínimo no site da MCont e quero planejar a distribuição de lucros.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraIrpfMinimo />
    </PaginaFerramenta>
  );
}
