"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { linkWhatsApp } from "@/content/site";
import { IconeWhatsApp } from "@/components/ui/icones";

/** Botão de WhatsApp fixo no canto, aparece depois que a pessoa passa da primeira dobra. */
export function WhatsAppFlutuante() {
  const [visivel, setVisivel] = useState(false);
  const href = linkWhatsApp();
  const externo = href.startsWith("http");

  useEffect(() => {
    const aoRolar = () => setVisivel(window.scrollY > window.innerHeight * 0.8);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <AnimatePresence>
      {visivel && (
        <motion.a
          href={href}
          {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          aria-label="Falar com um contador no WhatsApp"
          className="group fixed bottom-5 right-5 z-[60] flex h-14 items-center gap-2.5 rounded-full bg-marinho pl-4 pr-4 text-white shadow-[0_16px_36px_-12px_rgba(0,48,100,.65)] transition-colors hover:bg-noite sm:pr-5"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-dourado text-noite">
            <IconeWhatsApp size={17} />
          </span>
          <span className="hidden text-sm font-bold sm:inline">Fale com um contador</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
