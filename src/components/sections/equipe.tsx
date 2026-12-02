import Image from "next/image";
import { equipe } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";

/** Focus Cards: ao passar o mouse num membro, os outros desfocam. */
export function Equipe() {
  return (
    <section id="equipe" aria-labelledby="h-equipe" className="bg-fundo py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao
          id="h-equipe"
          rotulo="Equipe"
          titulo="Quem vai"
          destaque="cuidar da sua empresa"
          apoio="Conheça os contadores e especialistas de cada departamento."
        />
        <div className="group/equipe grid grid-cols-2 gap-4 lg:grid-cols-4">
          {equipe.map((m, i) => (
            <div
              key={i}
              className={`relative flex aspect-[3/4] items-end overflow-hidden rounded-card p-[18px] text-white transition duration-400 [@media(hover:hover)]:group-hover/equipe:[&:not(:hover)]:scale-[.98] [@media(hover:hover)]:group-hover/equipe:[&:not(:hover)]:blur-[3px] [@media(hover:hover)]:group-hover/equipe:[&:not(:hover)]:saturate-[.6] ${i % 2 ? "bg-[linear-gradient(160deg,#003064,#0d1b2a)]" : "bg-[linear-gradient(160deg,#1f3a5a,#0d1b2a)]"}`}
            >
              {m.foto ? (
                <>
                  <Image
                    src={m.foto}
                    alt={`${m.nome}, ${m.depto}`}
                    fill
                    sizes="(min-width: 1024px) 280px, 50vw"
                    className="object-cover"
                  />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(180deg,transparent,rgba(13,27,42,.88))]" />
                </>
              ) : (
                <span className="absolute left-[18px] top-4 text-xs font-semibold text-texto-claro">[FOTO]</span>
              )}
              <div className="relative">
                <b className="block">{m.nome}</b>
                <small className="flex items-center gap-2 text-[13px] text-[#c9d3df]">
                  <i className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: m.cor }} />
                  {m.depto}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
