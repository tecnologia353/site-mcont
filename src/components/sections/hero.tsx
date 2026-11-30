import Link from "next/link";
import { empresa, novidade, unidades } from "@/content/site";
import { Aurora } from "@/components/ui/aurora";
import { TextEffect } from "@/components/ui/text-effect";
import { Botao } from "@/components/ui/botao";
import { IconePino, IconeSeta, IconeWhatsApp } from "@/components/ui/icones";
import { TestimonialStack } from "./testimonial-stack";

export function Hero() {
  return (
    <section aria-labelledby="h-hero" className="relative isolate -mt-[86px] overflow-hidden bg-[linear-gradient(180deg,#fff_0%,var(--color-fundo)_100%)] pb-[72px] pt-[130px]">
      <Aurora tom="clara" />
      <div className="relative z-[2] mx-auto grid max-w-[1200px] items-center gap-12 px-5 lg:grid-cols-[1.1fr_.9fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <Link
            href={novidade.href}
            className="inline-flex max-w-full items-center gap-2.5 self-start rounded-full bg-white/70 py-[7px] pl-3.5 pr-2 text-[13px] font-semibold shadow-[inset_0_0_0_1px_rgba(0,48,100,.12)]"
          >
            <span className="texto-brilho min-w-0 truncate">{novidade.texto}</span>
            <span className="grid h-[26px] w-[26px] flex-none place-items-center rounded-full bg-marinho text-white">
              <IconeSeta size={14} />
            </span>
          </Link>

          <TextEffect
            id="h-hero"
            texto="Contabilidade de confiança, |perto de você.|"
            className="font-titulo text-[clamp(44px,7vw,88px)] font-normal leading-none tracking-[-0.015em] text-marinho"
          />

          <p className="max-w-[46ch] text-lg text-grafite">
            O escritório de contabilidade e assessoria empresarial que atende sua empresa pelo nome, em Rio Preto, em Jaci ou
            no WhatsApp. {empresa.valores}
          </p>

          <div className="flex flex-wrap gap-3">
            <Botao href="#contato">
              <IconeWhatsApp />
              Chamar no WhatsApp
            </Botao>
            <Botao href="#servicos" variante="secundario">
              Ver serviços
            </Botao>
          </div>

          <div className="grid max-w-[520px] gap-3 sm:grid-cols-2">
            {unidades.map((u) => (
              <a
                key={u.cidade}
                href={u.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-bloco bg-white/75 px-4 py-3.5 text-[13px] text-grafite shadow-[inset_0_0_0_1px_rgba(13,27,42,.06)] transition-colors hover:bg-white"
              >
                <IconePino className="mt-[3px] flex-none text-azul" />
                <span>
                  <b className="block text-sm text-noite">{u.cidade}</b>
                  {u.endereco}
                </span>
              </a>
            ))}
          </div>
        </div>

        <TestimonialStack />
      </div>
    </section>
  );
}
