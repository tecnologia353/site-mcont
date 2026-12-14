import { perguntas, linkWhatsApp } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { Botao } from "@/components/ui/botao";
import { DetailsAnimado } from "@/components/ui/details-animado";
import { IconeWhatsApp } from "@/components/ui/icones";

type Pergunta = { pergunta: string; resposta: string };

/** Dados estruturados de FAQ: permitem ao Google mostrar as perguntas no resultado de busca. */
function faqJsonLd(itens: readonly Pergunta[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((p) => ({
      "@type": "Question",
      name: p.pergunta,
      acceptedAnswer: { "@type": "Answer", text: p.resposta },
    })),
  };
}

/**
 * Perguntas frequentes com <details> nativo (abre sem JavaScript e funciona no teclado).
 * Com JavaScript, anima e funciona como sanfona: uma resposta aberta por vez.
 */
export function Perguntas({
  itens = perguntas,
  mensagem = "Olá! Tenho uma dúvida sobre a contabilidade da minha empresa.",
}: {
  itens?: readonly Pergunta[];
  mensagem?: string;
} = {}) {
  const whats = linkWhatsApp(mensagem);
  return (
    <section id="duvidas" aria-labelledby="h-duvidas" className="bg-fundo py-[clamp(64px,9vw,112px)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(itens)).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 px-5 lg:grid-cols-[.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28">
          <CabecalhoSecao id="h-duvidas" rotulo="Dúvidas" titulo="Perguntas" destaque="frequentes" />
          <p className="-mt-4 max-w-[38ch] text-grafite">Não achou a sua? Um contador responde pelo WhatsApp.</p>
          <div className="mt-6">
            <Botao href={whats} variante="secundario">
              <IconeWhatsApp size={17} />
              Perguntar no WhatsApp
            </Botao>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {itens.map((p, i) => (
            <DetailsAnimado
              key={p.pergunta}
              aberto={i === 0}
              grupo="duvidas"
              className="group relative rounded-card bg-white shadow-[inset_0_0_0_1px_var(--color-borda)] transition-shadow duration-300 before:absolute before:inset-y-5 before:left-0 before:w-[3px] before:rounded-r-full before:bg-azul before:opacity-0 before:transition-opacity before:duration-300 [&:hover:not([open])]:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-marinho)_28%,var(--color-borda))] aberto:shadow-[inset_0_0_0_1px_var(--color-borda),0_16px_36px_-22px_rgba(13,27,42,.4)] aberto:before:opacity-100"
              classeResumo="flex cursor-pointer list-none items-center gap-4 rounded-card px-[22px] py-5 text-noite outline-none focus-visible:ring-2 focus-visible:ring-azul focus-visible:ring-offset-2 focus-visible:ring-offset-fundo sm:gap-5 [&::-webkit-details-marker]:hidden"
              classeConteudo="pb-6 pl-[22px] pr-[22px] sm:pl-[calc(22px+28px+20px)] sm:pr-[calc(22px+32px+20px)]"
              resumo={
                <>
                  <span
                    aria-hidden="true"
                    className="hidden w-7 flex-none font-titulo text-[15px] tabular-nums text-grafite/70 transition-colors duration-300 group-aberto:text-azul sm:block"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[16.5px] font-semibold leading-snug sm:text-[17px]">{p.pergunta}</span>
                  <span
                    aria-hidden="true"
                    className="relative grid h-8 w-8 flex-none place-items-center rounded-full bg-nevoa text-marinho transition-colors duration-300 group-[:hover:not([open])]:bg-borda group-aberto:bg-marinho group-aberto:text-white"
                  >
                    <span className="absolute h-[2px] w-3 rounded bg-current" />
                    <span className="absolute h-3 w-[2px] rounded bg-current transition-transform duration-300 group-aberto:rotate-90 group-aberto:scale-0" />
                  </span>
                </>
              }
            >
              <p className="max-w-[62ch] border-t border-borda pt-4 text-[15px] leading-relaxed text-grafite">{p.resposta}</p>
            </DetailsAnimado>
          ))}
        </div>
      </div>
    </section>
  );
}
