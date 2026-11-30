"use client";

import { MotionConfig } from "motion/react";

/** Respeita "reduzir movimento" do sistema em todas as animações do Motion. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  );
}
