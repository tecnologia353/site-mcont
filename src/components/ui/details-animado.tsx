"use client";

import type { MouseEvent, ReactNode } from "react";

type Props = {
  resumo: ReactNode;
  children: ReactNode;
  aberto?: boolean;
  /** Itens com o mesmo grupo funcionam como sanfona: abrir um fecha os outros. */
  grupo?: string;
  className?: string;
  classeResumo?: string;
  classeConteudo?: string;
};

const DURACAO = 340;
const CURVA = "cubic-bezier(.2,.7,.2,1)";
const animacoes = new WeakMap<HTMLDetailsElement, Animation>();

const partes = (el: HTMLDetailsElement) => ({
  resumo: el.querySelector<HTMLElement>(":scope > summary")!,
  conteudo: el.querySelector<HTMLElement>(":scope > div")!,
});

function terminar(el: HTMLDetailsElement, abrir: boolean) {
  el.open = abrir;
  el.classList.remove("fechando");
  el.style.overflow = "";
  partes(el).conteudo.getAnimations().forEach((a) => a.cancel());
  animacoes.delete(el);
}

function fechar(el: HTMLDetailsElement) {
  const alturaAtual = `${el.offsetHeight}px`;
  animacoes.get(el)?.cancel();
  const { resumo, conteudo } = partes(el);
  el.style.overflow = "hidden";
  el.classList.add("fechando");
  const a = el.animate({ height: [alturaAtual, `${resumo.offsetHeight}px`] }, { duration: DURACAO, easing: CURVA });
  a.id = "fechar";
  conteudo.animate({ opacity: [1, 0] }, { duration: DURACAO * 0.6, easing: "ease-out", fill: "forwards" });
  animacoes.set(el, a);
  a.onfinish = () => terminar(el, false);
}

function abrir(el: HTMLDetailsElement) {
  const alturaAtual = `${el.offsetHeight}px`;
  animacoes.get(el)?.cancel();
  el.style.overflow = "hidden";
  el.classList.remove("fechando");
  el.open = true;
  const a = el.animate({ height: [alturaAtual, `${el.offsetHeight}px`] }, { duration: DURACAO, easing: CURVA });
  a.id = "abrir";
  partes(el).conteudo.animate(
    { opacity: [0, 1], transform: ["translateY(-6px)", "translateY(0)"] },
    { duration: DURACAO, easing: CURVA },
  );
  animacoes.set(el, a);
  a.onfinish = () => terminar(el, true);
}

/**
 * <details> nativo com animação de abrir e fechar.
 * Sem JavaScript (ou com movimento reduzido) abre e fecha normalmente, sem animação.
 */
export function DetailsAnimado({ resumo, children, aberto, grupo, className, classeResumo, classeConteudo }: Props) {
  function alternar(e: MouseEvent<HTMLElement>) {
    const el = e.currentTarget.parentElement as HTMLDetailsElement;
    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fechando = el.open && animacoes.get(el)?.id !== "fechar";

    if (!fechando && grupo) {
      document.querySelectorAll<HTMLDetailsElement>(`details[data-grupo="${grupo}"][open]`).forEach((outro) => {
        if (outro === el || animacoes.get(outro)?.id === "fechar") return;
        if (semAnimacao) outro.open = false;
        else fechar(outro);
      });
    }
    if (semAnimacao) return; // o navegador alterna sozinho
    e.preventDefault();
    if (fechando) fechar(el);
    else abrir(el);
  }

  return (
    <details open={aberto} data-grupo={grupo} className={className}>
      <summary onClick={alternar} className={classeResumo}>
        {resumo}
      </summary>
      <div className={classeConteudo}>{children}</div>
    </details>
  );
}
