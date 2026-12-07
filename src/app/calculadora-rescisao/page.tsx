import { CalculadoraRescisao } from "@/components/calculadora/calculadora-rescisao";
import { PaginaFerramenta } from "@/components/calculadora/pagina-ferramenta";
import { metadadosPagina } from "@/components/seo/metadados";
import { TABELAS } from "@/lib/folha";

export const metadata = metadadosPagina({
  titulo: `Calculadora de rescisão ${TABELAS.ano}`,
  descricao: `Calcule grátis a rescisão trabalhista de ${TABELAS.ano}: saldo de salário, aviso prévio proporcional, 13º, férias, multa do FGTS e descontos, para cada tipo de desligamento.`,
  caminho: "/calculadora-rescisao/",
});

const regras = [
  {
    titulo: "Cada motivo, uma conta",
    texto: "Dispensa sem justa causa, pedido de demissão, acordo, justa causa e fim de contrato a prazo têm verbas diferentes. A calculadora aplica as regras de cada um.",
  },
  {
    titulo: "Aviso prévio proporcional",
    texto: "30 dias mais 3 por ano completo de empresa, até 90. O aviso indenizado conta como tempo de serviço e aumenta os avos de 13º e férias.",
  },
  {
    titulo: "13º e férias",
    texto: "Cada mês com 15 dias ou mais de trabalho vale 1/12. Na justa causa, o empregado recebe só o saldo de salário e as férias vencidas.",
  },
  {
    titulo: "Multa do FGTS",
    texto: "Na dispensa sem justa causa, a empresa paga 40% sobre o saldo do FGTS. No acordo do art. 484-A, a multa e o aviso indenizado caem pela metade.",
  },
  {
    titulo: "Impostos",
    texto: "Saldo de salário e 13º têm INSS e IR, calculados separados. Aviso indenizado e férias indenizadas com 1/3 são isentos.",
  },
  {
    titulo: "Prazo de 10 dias",
    texto: "A rescisão é paga em até 10 dias corridos do fim do contrato (art. 477). O atraso gera multa de um salário a favor do empregado.",
  },
];

export default function Page() {
  return (
    <PaginaFerramenta
      caminho="/calculadora-rescisao/"
      area="Departamento pessoal"
      titulo="Calculadora de"
      destaque={`rescisão ${TABELAS.ano}.`}
      descricao="Escolha o motivo do desligamento, informe as datas e o salário e veja todas as verbas, os descontos, a multa do FGTS e o prazo de pagamento."
      selos={[`Tabelas ${TABELAS.ano}`, "7 tipos de desligamento", "Aviso proporcional"]}
      regras={regras}
      aviso={`Cálculo de referência com as tabelas de INSS e IRRF vigentes em ${TABELAS.ano}. Horas extras, adicionais variáveis, convenção coletiva e estabilidades podem mudar os valores. Confira com o seu contador antes de pagar.`}
      chamada={{
        titulo: "Rescisão sem erro",
        destaque: "e sem multa.",
        texto: "A MCont calcula o termo de rescisão, emite as guias do FGTS e envia o eSocial dentro do prazo.",
        mensagem: "Olá! Usei a calculadora de rescisão no site da MCont e quero ajuda com um desligamento.",
        botao: "Falar com um contador",
      }}
    >
      <CalculadoraRescisao />
    </PaginaFerramenta>
  );
}
