import Image from "next/image";
import Link from "next/link";
import { empresa, fotosHero, imagens, linkWhatsApp, novidade } from "@/content/site";
import { Foto } from "@/components/ui/foto";
import { TextEffect } from "@/components/ui/text-effect";
import { IconeEscudo, IconeSeta, IconeWhatsApp } from "@/components/ui/icones";

/**
 * Primeira dobra: foto de cortina de luz azul ao fundo, tudo centralizado.
 * Título leve em sans; o trecho entre | | se destaca só pela cor azul-clara.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="h-hero"
      className="relative isolate -mt-[86px] overflow-hidden bg-noite pb-20 pt-[150px] text-white"
    >
      {/* fundo: cortina de luz azul */}
      <Image
        src="/imagens/hero-fundo.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="pointer-events-none z-0 object-cover object-top"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] bg-[linear-gradient(180deg,transparent,var(--color-noite))]"
      />
      <div aria-hidden="true" className="grao z-[1]" />

      <div className="relative z-[2] mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center">
        <Link
          href={novidade.href}
          className="inline-flex max-w-full items-center gap-2.5 rounded-full bg-white/[0.08] py-[7px] pl-3.5 pr-2 text-[13px] font-semibold text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,.18)] backdrop-blur-md transition-colors hover:bg-white/[0.14]"
        >
          <span className="min-w-0 truncate">{novidade.texto}</span>
          <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-white text-marinho">
            <IconeSeta size={14} />
          </span>
        </Link>

        <h1 id="h-hero" className="mt-7 flex flex-col items-center">
          <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-texto-claro sm:text-[13px]">
            Contabilidade em São José do Rio Preto e Jaci
          </span>
          <TextEffect
            as="span"
            texto="Contabilidade de confiança, |perto de você.|"
            className="mt-4 block max-w-[15ch] font-titulo text-[clamp(42px,7.4vw,92px)] font-normal leading-[1.04] tracking-[-0.04em] text-white"
            destaqueClassName="text-azul-claro"
          />
        </h1>

        <p className="mt-6 max-w-[56ch] text-[clamp(16px,1.6vw,19px)] leading-relaxed text-[#c9d3df]">
          O escritório de contabilidade e assessoria empresarial que atende sua empresa pelo nome, em São José do Rio Preto, em Jaci ou
          no WhatsApp. <b className="font-semibold text-white">{empresa.valores}</b>
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href={linkWhatsApp()}
            {...(linkWhatsApp().startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex h-[54px] items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-7 text-[15px] font-bold text-noite shadow-[0_12px_30px_-10px_rgba(127,184,230,.6)] transition-colors hover:bg-nevoa"
          >
            <IconeWhatsApp />
            Chamar no WhatsApp
          </Link>
          <Link
            href="#servicos"
            className="inline-flex h-[54px] items-center whitespace-nowrap rounded-full bg-white/[0.07] px-7 text-[15px] font-bold text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,.14)] backdrop-blur-md transition-colors hover:bg-white/[0.13]"
          >
            Ver serviços
          </Link>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-texto-claro">
          <IconeEscudo size={15} className="text-azul-claro" />
          São José do Rio Preto e Jaci · Atendimento pelo WhatsApp
        </p>

        {/* vitrine: moldura de vidro com a foto */}
        <div className="mt-16 w-full max-w-[1120px] rounded-[30px] bg-white/[0.06] p-2.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.14),0_40px_80px_-30px_rgba(0,0,0,.6)] backdrop-blur-md">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,#1f3a5a,#0d1b2a)] sm:aspect-[16/8]">
            <Foto
              src={imagens.vitrine}
              alt="Equipe da MCont conversando com um cliente no escritório"
              rotulo={fotosHero[0]}
              sizes="(min-width: 1140px) 1100px, 100vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
