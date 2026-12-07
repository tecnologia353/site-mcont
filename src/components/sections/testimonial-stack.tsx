"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { depoimentos, fotosHero } from "@/content/site";
import { IconeSeta } from "@/components/ui/icones";

const posicoes = [
  { rotate: 0, x: 0, y: 0, scale: 1, opacity: 1, zIndex: 3 },
  { rotate: 5, x: 18, y: -8, scale: 0.94, opacity: 0.85, zIndex: 2 },
  { rotate: -6, x: -18, y: -4, scale: 0.9, opacity: 0.6, zIndex: 1 },
];
const fundos = [
  "bg-[linear-gradient(160deg,#1f3a5a,#0d1b2a)]",
  "bg-[linear-gradient(160deg,#003064,#0d1b2a)]",
  "bg-[linear-gradient(160deg,#00578a,#003064)]",
];

/** Fotos em pilha + depoimento que troca sozinho (Animated Testimonials, do Aceternity). */
export function TestimonialStack() {
  const [idx, setIdx] = useState(0);
  const reduzir = useReducedMotion();
  const total = fotosHero.length;

  useEffect(() => {
    if (reduzir) return;
    const t = setInterval(() => {
      if (!document.hidden) setIdx((i) => (i + 1) % total);
    }, 6000);
    return () => clearInterval(t);
  }, [reduzir, total]);

  const dep = depoimentos[idx % depoimentos.length];
  if (!dep) return null;

  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[420px]" role="region" aria-label="Depoimentos de clientes">
      {fotosHero.map((foto, k) => {
        const pos = posicoes[(k - idx + total) % total];
        return (
          <motion.div
            key={foto}
            animate={pos}
            transition={{ duration: 0.8 }}
            className={`absolute inset-x-0 bottom-[90px] top-0 flex items-end overflow-hidden rounded-[26px] p-5 text-[13px] font-semibold text-[#c9d3df] ${fundos[k % fundos.length]}`}
          >
            <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_10%,rgba(127,184,230,.35),transparent_60%)]" />
            <span className="relative">{foto}</span>
          </motion.div>
        );
      })}

      <div className="absolute inset-x-4 bottom-0 z-10 rounded-[20px] bg-white/90 px-5 py-[18px] shadow-[0_18px_40px_-16px_rgba(13,27,42,.35)] backdrop-blur-xl">
        <AnimatePresence mode="wait">
          <motion.q
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
            className="block font-titulo text-lg leading-snug text-noite"
            aria-live="polite"
          >
            {dep.texto}
          </motion.q>
        </AnimatePresence>
        <div className="mt-3 flex items-center justify-between gap-3 text-[13px] text-grafite">
          <span>{[dep.nome, dep.empresa].filter(Boolean).join(" · ")}</span>
          <span className="flex gap-1.5">
            <button type="button" onClick={() => setIdx((i) => (i - 1 + total) % total)} aria-label="Depoimento anterior" className="grid h-10 w-10 place-items-center rounded-full border border-borda bg-white text-marinho hover:bg-fundo">
              <IconeSeta size={14} className="-scale-x-100" />
            </button>
            <button type="button" onClick={() => setIdx((i) => (i + 1) % total)} aria-label="Próximo depoimento" className="grid h-10 w-10 place-items-center rounded-full border border-borda bg-white text-marinho hover:bg-fundo">
              <IconeSeta size={14} />
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
