import { radio } from "@/content/site";
import { Botao } from "@/components/ui/botao";

export function Radio() {
  return (
    <section aria-labelledby="h-radio" className="mx-auto max-w-[1200px] px-5 pb-[clamp(64px,9vw,112px)]">
      <div className="grid items-center gap-6 rounded-[24px] bg-fundo p-[clamp(22px,3vw,32px)] md:grid-cols-[auto_1fr_auto]">
        <div aria-hidden="true" className="flex h-11 items-end gap-1">
          {Array.from({ length: 7 }, (_, i) => (
            <i key={i} className="w-[5px] animate-onda rounded-[3px] bg-azul" style={{ animationDelay: `${i * -130}ms` }} />
          ))}
        </div>
        <div>
          <h3 id="h-radio" className="font-titulo text-[26px] font-normal leading-tight text-marinho">
            {radio.titulo}
          </h3>
          <p className="text-sm text-grafite">{radio.texto}</p>
        </div>
        <Botao href="#conteudos">Ouvir participações</Botao>
      </div>
    </section>
  );
}
