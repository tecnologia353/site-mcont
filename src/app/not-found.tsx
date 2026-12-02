import type { Metadata } from "next";
import Link from "next/link";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { IconeSeta, IconeWhatsApp } from "@/components/ui/icones";
import { Logo } from "@/components/ui/logo";
import { linkWhatsApp } from "@/content/site";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "O endereço acessado não existe ou mudou de lugar.",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col justify-between overflow-hidden bg-noite px-5 py-10 text-white">
      <Aurora tom="noite" />

      <header className="relative z-[2] mx-auto w-full max-w-[1200px]">
        <Link href="/" aria-label="Voltar para a página inicial da MCont" className="inline-flex">
          <Logo variante="branco" />
        </Link>
      </header>

      <section
        aria-labelledby="h-404"
        className="relative z-[2] mx-auto my-auto flex max-w-[680px] flex-col items-center py-16 text-center"
      >
        <span className="rotulo text-texto-claro">Erro 404</span>

        <h1
          id="h-404"
          className="mt-4 font-titulo text-[clamp(36px,6vw,68px)] font-normal leading-[1.06] tracking-[-0.035em] text-white"
        >
          Essa página não foi <span className="text-azul-claro">encontrada.</span>
        </h1>

        <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-[#c9d3df]">
          O endereço pode ter mudado ou não existir mais. Você pode voltar para a página inicial ou falar com um
          contador da nossa equipe.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Botao href="/" variante="ouro">
            Voltar para o início
            <IconeSeta />
          </Botao>
          <Botao href={linkWhatsApp()} variante="vidro">
            <IconeWhatsApp />
            Falar no WhatsApp
          </Botao>
        </div>
      </section>

      <footer className="relative z-[2] mx-auto w-full max-w-[1200px] text-center text-xs text-texto-claro">
        MCONT Assessoria Contábil · São José do Rio Preto e Jaci, SP
      </footer>
    </main>
  );
}
