"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Fio azul no topo mostrando quanto da página já foi lido (Scroll Progress). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-azul to-marinho"
    />
  );
}
