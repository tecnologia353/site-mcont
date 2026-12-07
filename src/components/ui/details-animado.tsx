"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type Props = {
  resumo: ReactNode;
  children: ReactNode;
  aberto?: boolean;
  className?: string;
  classeResumo?: string;
};

const DURACAO = 320;
const CURVA = "cubic-bezier(.2,.7,.2,1)";

/**
 * <details> nativo com animação de abrir e fechar.
 * Sem JavaScript (ou com movimento reduzido) abre e fecha normalmente, sem animação.
 */
export function DetailsAnimado({ resumo, children, aberto, className, classeResumo }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);
  const conteudoRef = useRef<HTMLDivElement>(null);
  const animacao = useRef<Animation | null>(null);

  function alternar(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    const conteudo = conteudoRef.current;
    if (!el || !conteudo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();

    const resumoEl = e.currentTarget;
    const fechando = el.open && animacao.current?.id !== "fechar";
    const alturaAtual = `${el.offsetHeight}px`;
    animacao.current?.cancel();

    if (fechando) {
      const alturaFinal = `${resumoEl.offsetHeight}px`;
      el.style.overflow = "hidden";
      el.classList.add("fechando");
      const a = el.animate({ height: [alturaAtual, alturaFinal] }, { duration: DURACAO, easing: CURVA });
      a.id = "fechar";
      conteudo.animate({ opacity: [1, 0] }, { duration: DURACAO * 0.6, easing: "ease-out", fill: "forwards" });
      animacao.current = a;
      a.onfinish = () => terminar(false);
      a.oncancel = () => el.classList.remove("fechando");
    } else {
      el.style.overflow = "hidden";
      el.classList.remove("fechando");
      el.open = true;
      const alturaFinal = `${el.offsetHeight}px`;
      const a = el.animate({ height: [alturaAtual, alturaFinal] }, { duration: DURACAO, easing: CURVA });
      a.id = "abrir";
      conteudo.animate(
        { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0)"] },
        { duration: DURACAO, easing: CURVA },
      );
      animacao.current = a;
      a.onfinish = () => terminar(true);
    }
  }

  function terminar(abrir: boolean) {
    const el = ref.current;
    if (!el) return;
    el.open = abrir;
    el.classList.remove("fechando");
    el.style.overflow = "";
    conteudoRef.current?.getAnimations().forEach((a) => a.cancel());
    animacao.current = null;
  }

  return (
    <details ref={ref} open={aberto} className={className}>
      <summary onClick={alternar} className={classeResumo}>
        {resumo}
      </summary>
      <div ref={conteudoRef}>{children}</div>
    </details>
  );
}
