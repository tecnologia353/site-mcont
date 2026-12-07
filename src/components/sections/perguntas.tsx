import { perguntas, linkWhatsApp } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { Botao } from "@/components/ui/botao";
import { DetailsAnimado } from "@/components/ui/details-animado";

/** Perguntas frequentes com <details> nativo (abre sem JavaScript e funciona no teclado), animado quando há JS. */
export function Perguntas() {
  const whats = linkWhatsApp("Olá! Tenho uma dúvida sobre a contabilidade da minha empresa.");
  return (
    <section id="duvidas" aria-labelledby="h-duvidas" className="bg-fundo py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <CabecalhoSecao id="h-duvidas" rotulo="Dúvidas" titulo="Perguntas" destaque="frequentes" />
          <p className="-mt-4 max-w-[38ch] text-grafite">Não achou a sua? Um contador responde pelo WhatsApp.</p>
          <div className="mt-6">
            <Botao href={whats} variante="secundario">
              Perguntar no WhatsApp
            </Botao>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          {perguntas.map((p, i) => (
            <DetailsAnimado
              key={p.pergunta}
              aberto={i === 0}
              className="group rounded-card bg-white shadow-[inset_0_0_0_1px_var(--color-borda)] transition-shadow duration-300 aberto:shadow-[inset_0_0_0_1px_var(--color-borda),0_14px_34px_-20px_rgba(13,27,42,.35)]"
              classeResumo="flex cursor-pointer list-none items-center justify-between gap-4 px-[22px] py-5 text-[17px] font-semibold text-noite [&::-webkit-details-marker]:hidden"
              resumo={
                <>
                  {p.pergunta}
                  <span
                    aria-hidden="true"
                    className="relative grid h-8 w-8 flex-none place-items-center rounded-full bg-nevoa text-marinho transition-colors duration-300 group-aberto:bg-marinho group-aberto:text-white"
                  >
                    <span className="absolute h-[2px] w-3 rounded bg-current" />
                    <span className="absolute h-3 w-[2px] rounded bg-current transition-transform duration-300 group-aberto:rotate-90 group-aberto:scale-0" />
                  </span>
                </>
              }
            >
              <p className="max-w-[62ch] px-[22px] pb-6 text-[15px] leading-relaxed text-grafite">{p.resposta}</p>
            </DetailsAnimado>
          ))}
        </div>
      </div>
    </section>
  );
}
