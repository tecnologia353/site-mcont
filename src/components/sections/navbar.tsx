"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navegacao, empresa } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { IconeFechar, IconeMenu } from "@/components/ui/icones";

/** Menu de vidro flutuante (Floating Navbar). Fica mais opaco depois de rolar a página. */
export function Navbar() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <div className="sticky top-3.5 z-50 mt-3.5 px-4">
      <nav
        aria-label="Menu principal"
        className={`mx-auto flex max-w-[1080px] items-center justify-between gap-4 rounded-full py-2 pl-[18px] pr-2 shadow-[inset_0_0_0_1px_rgba(13,27,42,.08),0_10px_30px_-14px_rgba(13,27,42,.25)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${rolou ? "bg-white/90" : "bg-white/60"}`}
      >
        <Link href="#topo" aria-label="MCont, início">
          <Logo />
        </Link>

        <ul className="hidden gap-0.5 xl:flex">
          {navegacao.map((item) => (
            <li key={item.href + item.rotulo}>
              <Link href={item.href} className="block whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-semibold text-noite hover:bg-marinho/[0.07]">
                {item.rotulo}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href={empresa.areaClienteUrl} className="hidden h-[42px] items-center whitespace-nowrap rounded-full bg-nevoa px-[18px] text-sm font-bold text-noite hover:bg-[#dbe3ec] xl:inline-flex">
            Área do cliente
          </Link>
          <Link href="#contato" className="hidden h-[42px] items-center whitespace-nowrap rounded-full bg-marinho px-[18px] text-sm font-bold text-white hover:bg-noite sm:inline-flex">
            Fale com um contador
          </Link>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="grid h-11 w-11 place-items-center rounded-full bg-nevoa text-noite xl:hidden"
          >
            {aberto ? <IconeFechar /> : <IconeMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {aberto && (
          <motion.div
            id="menu-movel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-[1080px] rounded-[22px] bg-white/95 p-2.5 shadow-[0_16px_40px_-16px_rgba(13,27,42,.35)] backdrop-blur-xl xl:hidden"
          >
            {[...navegacao, { rotulo: "Área do cliente", href: empresa.areaClienteUrl }].map((item) => (
              <Link key={item.rotulo} href={item.href} onClick={() => setAberto(false)} className="block rounded-bloco px-4 py-3.5 font-semibold text-noite hover:bg-fundo">
                {item.rotulo}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
