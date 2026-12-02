import Link from "next/link";
import Image from "next/image";
import { conteudos, imagens } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { Botao } from "@/components/ui/botao";

const fundos = { noite: "bg-noite", marinho: "bg-marinho", ardosia: "bg-ardosia" } as const;

export function Conteudos() {
  return (
    <section id="conteudos" aria-labelledby="h-cont" className="pb-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao
          id="h-cont"
          rotulo="Conteúdos"
          titulo="Notícia em pauta,"
          destaque="explicada."
          acao={
            <Botao href="#conteudos" variante="secundario">
              Ver todos os conteúdos
            </Botao>
          }
        />
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr_1fr]">
          {conteudos.map((c, i) => {
            const capa = imagens[c.imagem];
            return (
            <Link
              key={c.titulo}
              href={c.href}
              className="group flex flex-col overflow-hidden rounded-card bg-white shadow-[inset_0_0_0_1px_var(--color-borda)] transition duration-300 hover:-translate-y-1 hover:shadow-[inset_0_0_0_1px_var(--color-borda),0_18px_40px_-20px_rgba(13,27,42,.35)]"
            >
              <div className={`relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden p-[22px] text-white ${fundos[c.fundo]}`}>
                {capa && (
                  <>
                    <Image
                      src={capa}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 460px, 100vw"
                      className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(13,27,42,.35),rgba(13,27,42,.85))]" />
                  </>
                )}
                {i === 0 && !capa && (
                  <span aria-hidden="true" className="absolute right-4 top-4 h-[78px] w-[104px] bg-[radial-gradient(#fff_2.5px,transparent_3px)] bg-[length:26px_26px] opacity-[.18]" />
                )}
                <span className="flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-texto-claro after:h-px after:w-[34px] after:bg-current after:content-['']">
                  {c.editoria}
                </span>
                <strong className="font-titulo text-[clamp(24px,2.6vw,32px)] font-normal leading-[1.1] tracking-[-0.03em]">
                  {c.capaTitulo} <span className="text-azul-claro">{c.capaDestaque}</span>
                </strong>
              </div>
              <div className="flex flex-col gap-1.5 px-5 pb-[22px] pt-[18px]">
                <b>{c.titulo}</b>
                <span className="text-[13px] text-grafite">{c.resumo}</span>
              </div>
            </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
