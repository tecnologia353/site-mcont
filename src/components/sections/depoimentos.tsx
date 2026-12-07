import { depoimentos } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

/** Iniciais para o avatar: primeira letra do primeiro e do último nome ("Ana Paula Souza" → "AS"). */
function iniciais(nome: string) {
  const partes = nome
    .replace(/[^\p{L}\s]/gu, "")
    .split(/\s+/)
    .filter((p) => p.length > 2);
  if (partes.length === 0) return "?";
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

function Estrelas({ nota }: { nota: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`Nota ${nota} de 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          width={16}
          height={16}
          aria-hidden="true"
          className={i < nota ? "fill-depto-financeiro" : "fill-borda"}
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  );
}

/** Mural de depoimentos rolando (Infinite Moving Cards, do Aceternity). */
export function Depoimentos() {
  if (depoimentos.length === 0) return null;

  return (
    <section aria-labelledby="h-depo" className="py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao id="h-depo" rotulo="Feedbacks" titulo="O que dizem" destaque="nossos clientes" />
      </div>
      <InfiniteSlider duracao={60} className="py-4">
        {depoimentos.map((d, i) => (
          <figure
            key={i}
            className="relative mr-5 flex w-[min(380px,82vw)] flex-none flex-col overflow-hidden rounded-[22px] bg-white p-6 shadow-[inset_0_0_0_1px_var(--color-borda),0_10px_30px_-18px_rgba(13,27,42,.25)] transition-[transform,box-shadow] duration-300 ease-mcont hover:-translate-y-1 hover:shadow-[inset_0_0_0_1px_var(--color-borda),0_18px_40px_-18px_rgba(13,27,42,.35)]"
          >
            <svg
              viewBox="0 0 50 36"
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-5 h-9 w-12 fill-azul/10"
            >
              <path d="M0 36V22.5C0 9.6 6.6 2.1 19.8 0l1.8 5.1C14.7 7 11.3 10.6 10.8 16.2H19.5V36H0Zm28.5 0V22.5C28.5 9.6 35.1 2.1 48.3 0l1.8 5.1c-6.9 1.9-10.3 5.5-10.8 11.1H48V36H28.5Z" />
            </svg>

            <Estrelas nota={d.nota} />

            <blockquote className="mt-4 flex-1 font-titulo text-[16.5px] leading-relaxed text-noite">
              <p>“{d.texto}”</p>
            </blockquote>

            <figcaption className="mt-5 flex items-center gap-3 border-t border-borda pt-4">
              <span
                aria-hidden="true"
                className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[linear-gradient(140deg,var(--color-azul),var(--color-marinho))] font-marca text-[14px] font-bold text-white"
              >
                {iniciais(d.nome)}
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-[14.5px] font-bold text-noite">{d.nome}</span>
                <span className="truncate text-[13px] text-grafite">{[d.empresa, d.cidade].filter(Boolean).join(" · ") || d.fonte}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </InfiniteSlider>
    </section>
  );
}
