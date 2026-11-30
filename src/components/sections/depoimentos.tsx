import { depoimentos } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

/** Mural de depoimentos rolando (Infinite Moving Cards, do Aceternity). */
export function Depoimentos() {
  return (
    <section aria-labelledby="h-depo" className="py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao id="h-depo" rotulo="Feedbacks" titulo="O que dizem" destaque="nossos clientes" />
      </div>
      <InfiniteSlider duracao={60}>
        {depoimentos.map((d) => (
          <figure key={d.texto} className="mr-4 flex w-[min(340px,80vw)] flex-none flex-col gap-3.5 rounded-card bg-white p-[22px] shadow-[inset_0_0_0_1px_var(--color-borda)]">
            <blockquote className="font-titulo text-[17px] leading-relaxed text-noite">{d.texto}</blockquote>
            <figcaption className="text-[13px] text-grafite">{d.autor}</figcaption>
          </figure>
        ))}
      </InfiniteSlider>
    </section>
  );
}
