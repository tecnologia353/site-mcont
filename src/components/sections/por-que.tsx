import { diferenciais, imagens, numeros, linkWhatsApp } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { Foto } from "@/components/ui/foto";
import { Botao } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones";

/** Por que a MCont: foto de atendimento, diferenciais e números. */
export function PorQue() {
  return (
    <section id="por-que" aria-labelledby="h-porque" className="py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto grid max-w-[1200px] items-center gap-[clamp(32px,5vw,72px)] px-5 lg:grid-cols-[.9fr_1.1fr]">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] shadow-cartao">
            <Foto
              src={imagens.atendimento}
              alt="Contador da MCont atendendo um pequeno empresário"
              rotulo="[FOTO DE ATENDIMENTO]"
              sizes="(min-width: 1024px) 520px, 100vw"
            />
          </div>
          {/* selo flutuante */}
          <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-[20px] bg-white px-5 py-4 shadow-cartao sm:-right-6">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-dourado text-noite">
              <IconeWhatsApp />
            </span>
            <span className="text-[13px] leading-snug text-grafite">
              <b className="block text-[15px] text-noite">Resposta de gente</b>
              um contador, não um robô
            </span>
          </div>
        </div>

        <div>
          <CabecalhoSecao
            id="h-porque"
            rotulo="Por que a MCont"
            titulo="Contabilidade que"
            destaque="conhece você."
          />
          <ul className="-mt-2 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {diferenciais.map((d, i) => (
              <li key={d.titulo} className="flex flex-col gap-1.5 border-t border-borda pt-5">
                <span className="font-marca text-[13px] font-extrabold tabular-nums text-azul-texto">0{i + 1}</span>
                <b className="text-[17px] leading-snug text-noite">{d.titulo}</b>
                <span className="text-sm text-grafite">{d.texto}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid grid-cols-3 gap-4 rounded-[22px] bg-fundo p-5 sm:p-6">
            {numeros.map((n) => (
              <div key={n.rotulo} className="flex flex-col gap-1">
                <dt className="order-2 text-[13px] leading-snug text-grafite">{n.rotulo}</dt>
                <dd className="order-1 font-marca text-[clamp(26px,3vw,36px)] font-extrabold leading-none tracking-[-0.02em] text-marinho">
                  {n.valor}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <Botao href={linkWhatsApp()}>
              <IconeWhatsApp />
              Conversar com um contador
            </Botao>
          </div>
        </div>
      </div>
    </section>
  );
}
