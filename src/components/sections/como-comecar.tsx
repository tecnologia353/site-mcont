"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { casos, linkWhatsApp } from "@/content/site";
import { CabecalhoSecao } from "@/components/ui/secao";
import { Botao } from "@/components/ui/botao";
import { IconeSeta } from "@/components/ui/icones";

/** Abas com fundo deslizante (Animated Background) e painel com transição (Transition Panel). */
export function ComoComecar() {
  const [ativo, setAtivo] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const caso = casos[ativo];

  function teclado(e: React.KeyboardEvent, k: number) {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (k + d + casos.length) % casos.length;
    setAtivo(n);
    refs.current[n]?.focus();
  }

  return (
    <section id="comecar" aria-labelledby="h-comecar" className="py-[clamp(64px,9vw,112px)]">
      <div className="mx-auto max-w-[1200px] px-5">
        <CabecalhoSecao id="h-comecar" rotulo="Como começar" titulo="Qual é o seu" destaque="momento?" />
        <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div role="tablist" aria-label="Escolha o seu caso" aria-orientation="vertical" className="flex flex-col gap-1.5">
            {casos.map((c, k) => {
              const sel = k === ativo;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    refs.current[k] = el;
                  }}
                  role="tab"
                  id={`aba-${c.id}`}
                  aria-selected={sel}
                  aria-controls="painel-caso"
                  tabIndex={sel ? 0 : -1}
                  type="button"
                  onClick={() => setAtivo(k)}
                  onKeyDown={(e) => teclado(e, k)}
                  className={`relative flex items-start gap-4 rounded-card px-[22px] py-5 text-left transition-colors duration-300 ${sel ? "text-white" : "text-noite hover:bg-fundo"}`}
                >
                  {sel && <motion.span layoutId="fundo-aba" className="absolute inset-0 rounded-card bg-marinho" transition={{ duration: 0.5 }} />}
                  <span className={`relative grid h-9 w-9 flex-none place-items-center rounded-full transition-colors ${sel ? "bg-dourado text-noite" : "bg-nevoa text-marinho"}`}>
                    <IconeSeta />
                  </span>
                  <span className="relative">
                    <b className="block text-lg">{c.aba}</b>
                    <span className={`text-sm ${sel ? "text-[#c9d3df]" : "text-grafite"}`}>{c.resumo}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div id="painel-caso" role="tabpanel" aria-labelledby={`aba-${caso.id}`} className="flex flex-col gap-5 lg:pt-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={caso.id}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-5"
              >
                <h3 className="font-titulo text-[30px] font-normal leading-tight tracking-[-0.03em] text-marinho">{caso.titulo}</h3>
                <ol className="flex flex-col">
                  {caso.passos.map(([t, d], i) => (
                    <li key={t} className="grid grid-cols-[32px_1fr] gap-3.5 border-t border-borda py-3.5 first:border-t-0">
                      <span className="pt-0.5 font-marca text-[13px] font-extrabold tabular-nums text-azul-texto">0{i + 1}</span>
                      <span>
                        <b className="block text-[15px]">{t}</b>
                        <span className="text-sm text-grafite">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Botao href={linkWhatsApp(`Olá! Vim pelo site da MCont: ${caso.cta.toLowerCase()}.`)}>{caso.cta}</Botao>
                  {caso.id === "abrir" && (
                    <Link href="/abrir-empresa-sao-jose-do-rio-preto/" className="text-[15px] font-bold text-marinho underline underline-offset-4">
                      Como abrir empresa em São José do Rio Preto
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
