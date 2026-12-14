import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Perguntas } from "@/components/sections/perguntas";
import { Contato } from "@/components/sections/contato";
import { Rodape } from "@/components/sections/rodape";
import { WhatsAppFlutuante } from "@/components/ui/whatsapp-flutuante";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { CabecalhoSecao } from "@/components/ui/secao";
import { IconeSeta, IconeWhatsApp } from "@/components/ui/icones";
import { metadadosPagina } from "@/components/seo/metadados";
import { SITE_URL } from "@/components/seo/site-url";
import { linkWhatsApp, unidades } from "@/content/site";

const CAMINHO = "/abrir-empresa-sao-jose-do-rio-preto/";

export const metadata = metadadosPagina({
  titulo: "Abrir empresa em São José do Rio Preto",
  descricao:
    "Abra sua empresa em São José do Rio Preto com a MCont: tipo de empresa, regime de impostos, CNPJ, Jucesp, inscrição municipal e alvarás. Atendimento pelo WhatsApp ou no escritório.",
  caminho: CAMINHO,
});

const passos = [
  {
    titulo: "Conversa e planejamento",
    texto:
      "Entendemos o que você vai vender ou fazer, quem serão os sócios, o faturamento previsto e onde a empresa vai funcionar.",
  },
  {
    titulo: "Consulta de viabilidade na Prefeitura",
    texto:
      "Antes de qualquer registro, confirmamos com a Prefeitura de São José do Rio Preto se a atividade é permitida no endereço escolhido, pelas regras de zoneamento.",
  },
  {
    titulo: "Tipo de empresa e regime de impostos",
    texto:
      "Comparamos MEI, sociedade limitada unipessoal e sociedade limitada, e simulamos Simples Nacional e Lucro Presumido com os seus números.",
  },
  {
    titulo: "Registro na Jucesp e CNPJ",
    texto:
      "Preparamos o contrato social e fazemos o registro na Junta Comercial do Estado de São Paulo e o CNPJ na Receita Federal, pela Redesim. Você só assina.",
  },
  {
    titulo: "Inscrições e licenças",
    texto:
      "Inscrição municipal para quem presta serviço, inscrição estadual na Sefaz-SP para comércio e indústria e, conforme a atividade, Vigilância Sanitária e Corpo de Bombeiros.",
  },
  {
    titulo: "Empresa pronta para faturar",
    texto:
      "Certificado digital, emissão de nota fiscal, primeiras guias de impostos e o calendário de obrigações da sua empresa.",
  },
];

const tipos = [
  {
    titulo: "MEI",
    para: "Para quem trabalha sozinho",
    texto:
      "Imposto fixo por mês no DAS e abertura no mesmo dia. Vale para atividades permitidas, com faturamento dentro do limite anual e até um empregado.",
  },
  {
    titulo: "Sociedade limitada unipessoal",
    para: "Para quem tem um negócio sem sócios",
    texto:
      "Um único dono, sem capital mínimo, com o patrimônio pessoal separado do da empresa. Pode ficar no Simples Nacional ou no Lucro Presumido.",
  },
  {
    titulo: "Sociedade limitada",
    para: "Para quem vai empreender com sócios",
    texto:
      "Dois ou mais sócios, com a participação, as funções e a retirada de cada um definidas no contrato social.",
  },
];

const documentos = [
  "RG e CPF de todos os sócios",
  "Comprovante de endereço residencial dos sócios",
  "Endereço completo do local da empresa e o número do IPTU do imóvel",
  "Descrição do que a empresa vai fazer ou vender",
  "Valor do capital social e a divisão entre os sócios",
  "Conta gov.br dos sócios, nível prata ou ouro",
];

const perguntasAbertura = [
  {
    pergunta: "Quanto tempo leva para abrir uma empresa em São José do Rio Preto?",
    resposta:
      "Um MEI costuma ficar pronto no mesmo dia. Para os outros tipos, o prazo depende da atividade: atividades de baixo risco são dispensadas de alvará e saem mais rápido, enquanto as que precisam de vistoria da Vigilância Sanitária ou do Corpo de Bombeiros levam mais tempo. Na conversa inicial passamos a estimativa para o seu caso.",
  },
  {
    pergunta: "Posso abrir a empresa no endereço da minha casa?",
    resposta:
      "Em muitos casos, sim, principalmente para prestação de serviços sem atendimento ao público. Quem decide é o zoneamento da Prefeitura de São José do Rio Preto para a sua atividade naquele endereço. Por isso a consulta de viabilidade é o primeiro passo, antes de qualquer registro.",
  },
  {
    pergunta: "Quanto custa abrir uma empresa?",
    resposta:
      "O registro do MEI é gratuito. Nos outros tipos há taxas da Junta Comercial e, conforme a atividade, da Prefeitura e dos órgãos de licença. Os honorários da MCont vêm numa proposta com valor fechado, depois de entender o seu caso.",
  },
  {
    pergunta: "Qual é o melhor regime de impostos para começar?",
    resposta:
      "Depende da atividade, do faturamento previsto e da folha de pagamento. Para muitos negócios o Simples Nacional é o mais barato, mas nem sempre: alguns serviços pagam menos no Lucro Presumido. Simulamos os dois cenários antes de abrir a empresa.",
  },
  {
    pergunta: "Preciso de contador para abrir um MEI?",
    resposta:
      "A lei não obriga. Mas o contador confere se a sua atividade pode ser MEI, evita erros no cadastro e avisa antes de você passar do limite de faturamento, quando a empresa precisa mudar de tipo.",
  },
  {
    pergunta: "Vocês abrem empresas em cidades vizinhas a São José do Rio Preto?",
    resposta:
      "Sim. Além das unidades de São José do Rio Preto e Jaci, atendemos empresas de toda a região, como Mirassol, Bady Bassitt, Cedral e Guapiaçu. A maior parte do processo é digital e conversamos pelo WhatsApp.",
  },
];

const sede = unidades[0];

/** Dados estruturados: o serviço oferecido na cidade e a trilha de navegação. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Abertura de empresa em São José do Rio Preto",
    serviceType: "Abertura de empresa",
    url: `${SITE_URL}${CAMINHO}`,
    provider: { "@id": `${SITE_URL}/#organizacao` },
    areaServed: {
      "@type": "City",
      name: "São José do Rio Preto",
      containedInPlace: { "@type": "State", name: "São Paulo" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Abrir empresa em São José do Rio Preto", item: `${SITE_URL}${CAMINHO}` },
    ],
  },
];

export default function AbrirEmpresaRioPretoPage() {
  const whats = linkWhatsApp("Olá! Vim pelo site da MCont e quero abrir uma empresa em São José do Rio Preto.");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="topo">
        <section
          aria-labelledby="h-abrir"
          className="relative isolate -mt-[86px] overflow-hidden bg-noite pb-[clamp(56px,8vw,96px)] pt-[150px] text-white"
        >
          <Aurora tom="noite" />
          <div className="relative z-[2] mx-auto flex max-w-[1200px] flex-col items-start px-5">
            <nav aria-label="Trilha de navegação" className="text-[13px] text-texto-claro">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white">
                  Abrir empresa em São José do Rio Preto
                </li>
              </ol>
            </nav>
            <h1
              id="h-abrir"
              className="mt-6 max-w-[20ch] font-titulo text-[clamp(38px,6vw,72px)] font-normal leading-[1.05] tracking-[-0.04em]"
            >
              Abrir empresa em São José do Rio Preto{" "}
              <span className="text-azul-claro">com quem conhece a cidade.</span>
            </h1>
            <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-[#c9d3df]">
              A MCont cuida da abertura da sua empresa do começo ao fim: escolha do tipo de empresa e do regime de
              impostos, registro na Jucesp, CNPJ, inscrição na Prefeitura de São José do Rio Preto e alvarás. Você foca no negócio e
              só assina.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Botao href={whats} variante="ouro">
                <IconeWhatsApp />
                Quero abrir minha empresa
              </Botao>
              <Botao href="#passos" variante="vidro">
                Ver o passo a passo
              </Botao>
            </div>
          </div>
        </section>

        <section id="passos" aria-labelledby="h-passos" className="scroll-mt-24 py-[clamp(64px,9vw,112px)]">
          <div className="mx-auto max-w-[1200px] px-5">
            <CabecalhoSecao
              id="h-passos"
              rotulo="Passo a passo"
              titulo="Como abrir uma empresa"
              destaque="em São José do Rio Preto."
              apoio="O caminho é o mesmo para quase todo negócio. O que muda é a atividade, que define as licenças e o prazo."
            />
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {passos.map((p, i) => (
                <li
                  key={p.titulo}
                  className="flex flex-col gap-3 rounded-card bg-white p-[26px] shadow-[inset_0_0_0_1px_var(--color-borda)]"
                >
                  <span className="font-marca text-[13px] font-extrabold tabular-nums text-azul-texto">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-noite">{p.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-grafite">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="h-tipos" className="bg-fundo py-[clamp(64px,9vw,112px)]">
          <div className="mx-auto max-w-[1200px] px-5">
            <CabecalhoSecao
              id="h-tipos"
              rotulo="Tipo de empresa"
              titulo="Qual empresa abrir"
              destaque="no seu caso?"
              apoio="A escolha muda os impostos, a responsabilidade dos sócios e o quanto a empresa pode crescer. Ajudamos a decidir antes do registro."
            />
            <ul className="grid gap-4 md:grid-cols-3">
              {tipos.map((t) => (
                <li
                  key={t.titulo}
                  className="flex flex-col gap-3 rounded-card bg-white p-[26px] shadow-[inset_0_0_0_1px_var(--color-borda)]"
                >
                  <span className="self-start rounded-full bg-nevoa px-3 py-1 text-[12px] font-semibold text-azul-texto">
                    {t.para}
                  </span>
                  <h3 className="text-[20px] font-bold text-noite">{t.titulo}</h3>
                  <p className="text-[15px] leading-relaxed text-grafite">{t.texto}</p>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-[70ch] text-[15px] leading-relaxed text-grafite">
              Quer ter uma ideia dos impostos antes de conversar? Use a{" "}
              <Link href="/calculadora-simples-nacional/" className="font-semibold text-marinho underline underline-offset-4">
                calculadora do Simples Nacional
              </Link>{" "}
              e a{" "}
              <Link href="/calculadora-lucro-presumido/" className="font-semibold text-marinho underline underline-offset-4">
                calculadora do Lucro Presumido
              </Link>
              . Para o salário dos sócios, veja a{" "}
              <Link href="/calculadora-pro-labore/" className="font-semibold text-marinho underline underline-offset-4">
                calculadora de pró-labore
              </Link>
              .
            </p>
          </div>
        </section>

        <section aria-labelledby="h-docs" className="py-[clamp(64px,9vw,112px)]">
          <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <CabecalhoSecao id="h-docs" rotulo="Documentos" titulo="O que separar" destaque="para começar." />
              <p className="-mt-4 max-w-[44ch] text-grafite">
                Com esses dados em mãos a abertura anda rápido. Se faltar algo, a gente orienta onde conseguir.
              </p>
              <div className="mt-6">
                <Botao href={whats}>
                  Começar a abertura
                  <IconeSeta />
                </Botao>
              </div>
            </div>
            <ul className="flex flex-col">
              {documentos.map((d) => (
                <li key={d} className="flex items-start gap-3.5 border-t border-borda py-4 first:border-t-0">
                  <span
                    aria-hidden="true"
                    className="mt-[3px] grid h-6 w-6 flex-none place-items-center rounded-full bg-marinho text-[12px] font-bold text-white"
                  >
                    ✓
                  </span>
                  <span className="text-[16px] text-noite">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="h-local" className="py-[clamp(64px,9vw,112px)]">
          <div className="mx-auto max-w-[1200px] px-5">
            <CabecalhoSecao
              id="h-local"
              rotulo="Escritório em São José do Rio Preto"
              titulo="Atendimento perto de você,"
              destaque="na Vila Ercília."
            />
            <div className="-mt-4 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
              <p className="max-w-[62ch] text-[16px] leading-relaxed text-grafite">
                Nosso escritório fica na {sede.endereco}, {sede.bairro}, em São José do Rio Preto, CEP {sede.cep}. Você pode
                resolver tudo pelo WhatsApp ou passar aqui para conversar com um contador. Também atendemos na unidade de
                Jaci e empresas de toda a região de São José do Rio Preto.
              </p>
              <div>
                <Botao href={sede.mapa} variante="secundario">
                  Ver no Google Maps
                  <IconeSeta />
                </Botao>
              </div>
            </div>
          </div>
        </section>

        <Perguntas
          itens={perguntasAbertura}
          mensagem="Olá! Tenho uma dúvida sobre abrir empresa em São José do Rio Preto."
        />
        <Contato />
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
