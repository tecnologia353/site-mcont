import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Rodape } from "@/components/sections/rodape";
import { WhatsAppFlutuante } from "@/components/ui/whatsapp-flutuante";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { IconeSeta, IconeWhatsApp } from "@/components/ui/icones";
import { CalculadoraJornada } from "@/components/calculadora/calculadora-jornada";
import { linkWhatsApp } from "@/content/site";
import { OG_IMAGE } from "@/components/seo/site-url";

const descricao =
  "Calcule grátis as horas diurnas e noturnas da jornada de trabalho, com hora noturna reduzida (CLT, art. 73) e prorrogação pela Súmula 60 do TST.";

export const metadata: Metadata = {
  title: "Calculadora de jornada diurna e noturna",
  description: descricao,
  alternates: { canonical: "/calculadora-de-jornada/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "MCONT Assessoria Contábil",
    url: "/calculadora-de-jornada/",
    title: "Calculadora de jornada diurna e noturna | MCont",
    description: descricao,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculadora de jornada diurna e noturna | MCont",
    description: descricao,
    images: [OG_IMAGE],
  },
};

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

export default function CalculadoraDeJornadaPage() {
  const whats = linkWhatsApp("Olá! Usei a calculadora de jornada no site da MCont e quero falar com o departamento pessoal.");

  return (
    <>
      <Navbar />
      <main id="topo">
        <section
          aria-labelledby="h-calc"
          className="relative isolate -mt-[86px] overflow-hidden bg-noite pb-[clamp(56px,8vw,96px)] pt-[150px] text-white print:hidden"
        >
          <Aurora tom="noite" />
          <div className="relative z-[2] mx-auto flex max-w-[1200px] flex-col items-start px-5">
            <span className="rotulo text-texto-claro">
              <Link href="/ferramentas/" className="underline-offset-4 transition-colors hover:text-white hover:underline">
                Ferramentas
              </Link>
              · Departamento pessoal
            </span>
            <h1
              id="h-calc"
              className="mt-4 max-w-[18ch] font-titulo text-[clamp(38px,6vw,72px)] font-normal leading-[1.05] tracking-[-0.04em]"
            >
              Calculadora de jornada <span className="text-azul-claro">diurna e noturna.</span>
            </h1>
            <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-[#c9d3df]">
              Informe entrada, intervalo e saída de cada dia. As horas noturnas (22h às 5h) já saem convertidas pela hora
              reduzida de 52min30s, e os totais da semana e do mês atualizam na hora.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2 text-[12px] font-semibold text-white/85">
              {["CLT, art. 73", "Súmula 60 do TST", "Grátis e sem cadastro"].map((t) => (
                <li key={t} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.16)]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Calculadora" className="relative z-[3] mx-auto -mt-[clamp(28px,4vw,48px)] max-w-[1200px] px-5 print:mt-0">
          <h2 className="hidden font-titulo text-[28px] text-marinho print:block">Jornada diurna e noturna · MCONT</h2>
          <CalculadoraJornada />
        </section>

        <section aria-labelledby="h-regras" className="mx-auto max-w-[1200px] px-5 py-[clamp(56px,8vw,96px)] print:hidden">
          <span className="rotulo">Como o cálculo funciona</span>
          <h2
            id="h-regras"
            className="mt-3.5 max-w-[22ch] font-titulo text-[clamp(28px,3.8vw,44px)] font-normal leading-[1.1] tracking-[-0.035em] text-marinho"
          >
            As regras por trás de <span className="text-azul">cada número.</span>
          </h2>
          <ul className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {regras.map((r, i) => (
              <li key={r.titulo} className="rounded-card bg-white p-[22px] shadow-[inset_0_0_0_1px_var(--color-borda)]">
                <span className="font-marca text-[13px] font-extrabold text-azul">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-noite">{r.titulo}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-grafite">{r.texto}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-grafite">
            Cálculo de referência conforme CLT, art. 73, e Súmula 60 do TST. Convenções coletivas podem prever regras
            diferentes.
          </p>

          <div className="relative isolate mt-12 overflow-hidden rounded-[22px] bg-marinho px-[clamp(22px,4vw,48px)] py-[clamp(28px,4vw,44px)] text-white">
            <Aurora tom="noite" />
            <div className="relative z-[2] flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-[52ch]">
                <h2 className="font-titulo text-[clamp(24px,2.8vw,34px)] font-normal leading-[1.15] tracking-[-0.03em]">
                  Tem equipe no turno da noite? <span className="text-azul-claro">A gente cuida da folha.</span>
                </h2>
                <p className="mt-2.5 text-[#c9d3df]">
                  Adicional noturno, escalas, banco de horas e eSocial com quem conhece a sua empresa.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Botao href={whats} variante="ouro">
                  <IconeWhatsApp />
                  Falar com o DP
                </Botao>
                <Botao href="/#servicos" variante="vidro">
                  Ver serviços
                  <IconeSeta />
                </Botao>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="print:hidden">
        <Rodape />
        <WhatsAppFlutuante />
      </div>
    </>
  );
}
