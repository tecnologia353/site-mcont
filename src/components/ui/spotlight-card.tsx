"use client";

import { useRef } from "react";

/**
 * Card que acende onde o ponteiro passa, com borda dourada
 * (Card Spotlight + Glowing Effect, do Aceternity). Estilos em `.spot` no globals.css.
 */
export function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  function mover(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <article ref={ref} onPointerMove={mover} className={`spot relative overflow-hidden rounded-card ${className}`}>
      {children}
    </article>
  );
}
