import { servicos } from "@/content/site";
import { Aurora } from "@/components/ui/aurora";
import { CabecalhoSecao } from "@/components/ui/secao";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { IconeDeServico } from "@/components/ui/icones";

export function Servicos() {
  return (
    <section id="servicos" aria-labelledby="h-serv" className="relative isolate overflow-hidden bg-noite py-[clamp(64px,9vw,112px)] text-white">
      <Aurora tom="noite" />
      <div className="relative z-[2] mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao
          escuro
          id="h-serv"
          rotulo="Serviços"
          titulo="Todas as áreas da contabilidade,"
          destaque="num só lugar."
          apoio="Cada departamento tem gente dedicada. Você fala com uma equipe só, que conhece a sua empresa inteira."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s) => (
            <SpotlightCard
              key={s.titulo}
              className={`flex min-w-0 flex-col gap-3 p-[26px] shadow-[inset_0_0_0_1px_rgba(255,255,255,.09)] ${s.destaque ? "bg-[linear-gradient(160deg,rgba(0,48,100,.9),rgba(19,38,59,.7))]" : "bg-superficie-escura/60"}`}
            >
              <span className={`relative grid h-11 w-11 place-items-center rounded-item ${s.destaque ? "bg-dourado text-noite" : "bg-azul-claro/[0.12] text-azul-claro"}`}>
                <IconeDeServico nome={s.icone} />
              </span>
              <h3 className="relative text-lg font-bold leading-snug">{s.titulo}</h3>
              <p className="relative text-sm text-texto-claro">{s.texto}</p>
              <ul className="relative mt-auto flex flex-wrap gap-1.5">
                {s.itens.map((i) => (
                  <li key={i} className="rounded-full bg-white/[0.07] px-2.5 py-[5px] text-xs font-semibold text-[#c9d3df]">
                    {i}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
