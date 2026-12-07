import type { ReactNode } from "react";
import { empresa, unidades, linkWhatsApp } from "@/content/site";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { IconeInstagram, IconePino, IconeWhatsApp } from "@/components/ui/icones";

type Item = { rotulo: string; valor: string; href: string; icone: ReactNode };

export function Contato() {
  const whats = linkWhatsApp();
  const itens: Item[] = [
    { rotulo: "WhatsApp", valor: empresa.whatsapp, href: whats, icone: <IconeWhatsApp size={18} /> },
    ...unidades.map((u) => ({ rotulo: u.cidade, valor: u.endereco, href: u.mapa, icone: <IconePino size={18} /> })),
    { rotulo: "Instagram", valor: empresa.instagram, href: empresa.instagramUrl, icone: <IconeInstagram size={18} /> },
  ];
  return (
    <section id="contato" aria-labelledby="h-cta" className="relative isolate overflow-hidden bg-noite py-[clamp(64px,9vw,112px)] text-white">
      <Aurora tom="noite" />
      <div className="relative z-[2] mx-auto grid max-w-[1200px] items-center gap-12 px-5 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <span className="rotulo text-texto-claro">Contato</span>
          <h2 id="h-cta" className="mt-3.5 font-titulo text-[clamp(36px,5.4vw,64px)] font-normal leading-[1.08] tracking-[-0.035em]">
            Vamos conversar sobre a <span className="text-azul-claro">sua empresa?</span>
          </h2>
          <p className="mt-[18px] max-w-[46ch] text-[#c9d3df]">
            Chame no WhatsApp ou visite uma das unidades. Um contador responde e explica os próximos passos.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Botao href={whats} variante="ouro">
              <IconeWhatsApp />
              Fale com um contador
            </Botao>
          </div>
        </div>
        <ul className="grid gap-7 sm:grid-cols-2 lg:grid-cols-1">
          {itens.map((item) => {
            const externo = item.href.startsWith("http");
            return (
              <li key={item.rotulo}>
                <a
                  href={item.href}
                  {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-start gap-4"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full text-azul-claro ring-1 ring-white/15 transition-colors group-hover:bg-white/10">
                    {item.icone}
                  </span>
                  <span className="flex flex-col">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-texto-claro">{item.rotulo}</span>
                    <span className="mt-1 text-[17px] font-semibold text-white underline-offset-4 group-hover:underline">{item.valor}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
