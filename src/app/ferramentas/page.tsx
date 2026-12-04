import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Rodape } from "@/components/sections/rodape";
import { WhatsAppFlutuante } from "@/components/ui/whatsapp-flutuante";
import { Aurora } from "@/components/ui/aurora";
import {
  IconeCalculadora,
  IconePorcentagem,
  IconeAlarme,
  IconeMoedas,
  IconeCalendario,
  IconeCarteira,
  IconeCasa,
  IconeCronometro,
  IconeDocumento,
  IconeEquipe,
  IconeGuardaChuva,
  IconeLampada,
  IconeMaleta,
  IconeRecibo,
  IconeRelogio,
  IconeSeta,
  IconeSol,
  IconeWhatsApp,
} from "@/components/ui/icones";
import { OG_IMAGE } from "@/components/seo/site-url";
import { ferramentas, linkWhatsApp } from "@/content/site";

const titulo = "Ferramentas gratuitas | MCont";
const descricao =
  "Calculadoras gratuitas da MCont com as regras de 2026: salário líquido, rescisão, aviso prévio, pró-labore, férias, horas extras, custo do funcionário, RPA, seguro-desemprego, salário intermitente, IR sobre aluguel, IRPF mínimo, Simples Nacional, Lucro Presumido e jornada.";

export const metadata: Metadata = {
  title: "Ferramentas gratuitas",
  description: descricao,
  alternates: { canonical: "/ferramentas/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "MCONT Assessoria Contábil",
    url: "/ferramentas/",
    title: titulo,
    description: descricao,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: titulo,
    description: descricao,
    images: [OG_IMAGE],
  },
};

const icones = {
  relogio: IconeRelogio,
  carteira: IconeCarteira,
  maleta: IconeMaleta,
  sol: IconeSol,
  cronometro: IconeCronometro,
  equipe: IconeEquipe,
  recibo: IconeRecibo,
  guardaChuva: IconeGuardaChuva,
  casa: IconeCasa,
  documento: IconeDocumento,
  calendario: IconeCalendario,
  calculadora: IconeCalculadora,
  porcentagem: IconePorcentagem,
  alarme: IconeAlarme,
  moedas: IconeMoedas,
} as const;

export default function FerramentasPage() {
  const sugestao = linkWhatsApp("Olá! Vi as ferramentas no site da MCont e queria sugerir uma nova.");

  return (
    <>
      <Navbar />
      <main id="topo">
        <section
          aria-labelledby="h-ferramentas"
          className="relative isolate -mt-[86px] overflow-hidden bg-noite pb-[clamp(56px,8vw,96px)] pt-[150px] text-white"
        >
          <Aurora tom="noite" />
          <div className="relative z-[2] mx-auto flex max-w-[1200px] flex-col items-start px-5">
            <span className="rotulo text-texto-claro">Ferramentas</span>
            <h1
              id="h-ferramentas"
              className="mt-4 max-w-[18ch] font-titulo text-[clamp(38px,6vw,72px)] font-normal leading-[1.05] tracking-[-0.04em]"
            >
              Ferramentas para o <span className="text-azul-claro">seu dia a dia.</span>
            </h1>
            <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-[#c9d3df]">
              Calculadoras e utilitários gratuitos, feitos pela equipe da MCont para resolver as contas do cotidiano da
              sua empresa. Sem cadastro e direto no navegador.
            </p>
          </div>
        </section>

        <section
          aria-label="Lista de ferramentas"
          className="relative z-[3] mx-auto -mt-[clamp(28px,4vw,48px)] max-w-[1200px] px-5 pb-[clamp(56px,8vw,96px)]"
        >
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ferramentas.map((f) => {
              const Icone = icones[f.icone];
              return (
                <li key={f.href}>
                  <Link
                    href={f.href}
                    className="group flex h-full flex-col rounded-card bg-white p-[26px] shadow-[inset_0_0_0_1px_var(--color-borda),0_20px_44px_-24px_rgba(13,27,42,.35)] transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_var(--color-azul),0_24px_50px_-22px_rgba(13,27,42,.45)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-bloco bg-marinho text-white">
                        <Icone />
                      </span>
                      <span className="rounded-full bg-fundo px-3 py-1 text-[12px] font-semibold text-azul-texto">
                        {f.area}
                      </span>
                    </div>
                    <h2 className="mt-5 text-[20px] font-bold text-noite">{f.rotulo}</h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-grafite">{f.resumo}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {f.selos.map((s) => (
                        <li key={s} className="rounded-full bg-nevoa px-2.5 py-1 text-[11.5px] font-semibold text-noite">
                          {s}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-bold text-marinho">
                      Abrir ferramenta
                      <IconeSeta className="transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}

            <li>
              <a
                href={sugestao}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-card border-2 border-dashed border-borda bg-fundo p-[26px] transition-colors duration-300 hover:border-azul"
              >
                <span className="grid h-12 w-12 place-items-center rounded-bloco bg-white text-azul shadow-[inset_0_0_0_1px_var(--color-borda)]">
                  <IconeLampada />
                </span>
                <h2 className="mt-5 text-[20px] font-bold text-noite">Mais ferramentas em breve</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-grafite">
                  Precisa de alguma conta que faz sempre à mão? Conte para a gente qual ferramenta ajudaria a sua empresa.
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-bold text-marinho">
                  <IconeWhatsApp size={16} />
                  Sugerir uma ferramenta
                </span>
              </a>
            </li>
          </ul>
        </section>
      </main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  );
}
