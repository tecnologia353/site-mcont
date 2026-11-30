"use client";

import { motion } from "motion/react";

/**
 * Título que surge palavra a palavra com desfoque (como o Text Effect do Motion Primitives).
 * Trechos entre | | recebem destaque de cor: "Contabilidade de confiança, |perto de você.|"
 */
export function TextEffect({
  texto,
  as: Tag = "h1",
  className = "",
  destaqueClassName = "text-azul-texto",
  id,
}: {
  texto: string;
  as?: "h1" | "h2";
  className?: string;
  destaqueClassName?: string;
  id?: string;
}) {
  const MotionTag = motion[Tag];
  let i = 0;
  const partes = texto.split("|");

  return (
    <MotionTag
      id={id}
      className={className}
      aria-label={texto.replace(/\|/g, "")}
      initial="oculto"
      animate="visivel"
      variants={{ visivel: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
    >
      {partes.map((parte, k) => {
        const palavras = parte.split(/(\s+)/).map((p, j) =>
          p.trim() ? (
            <motion.span
              key={`${k}-${j}`}
              aria-hidden="true"
              className="inline-block"
              custom={i++}
              variants={{
                oculto: { opacity: 0, y: 10, filter: "blur(8px)" },
                visivel: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7 } },
              }}
            >
              {p}
            </motion.span>
          ) : (
            p
          ),
        );
        return k % 2 ? (
          <span key={k} className={destaqueClassName}>
            {palavras}
          </span>
        ) : (
          <span key={k}>{palavras}</span>
        );
      })}
    </MotionTag>
  );
}
