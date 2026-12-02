"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { navegacao, empresa, linkWhatsApp } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { IconeFechar, IconeMenu, IconeWhatsApp } from "@/components/ui/icones";

const itemMenu =
  "flex h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full px-5 text-[14.5px] font-semibold text-noite transition-colors hover:bg-white";

const Chevron = ({ aberto }: { aberto: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-300 ${aberto ? "rotate-180" : ""}`}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/** Menu de vidro flutuante (Floating Navbar). Fica mais opaco depois de rolar a página. */
export function Navbar() {
  const caminho = usePathname();
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [suspenso, setSuspenso] = useState(false);
  const refSuspenso = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 40);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  // Fecha a lista de ferramentas com Esc ou clique fora.
  useEffect(() => {
    if (!suspenso) return;
    const aoClicar = (e: PointerEvent) => {
      if (!refSuspenso.current?.contains(e.target as Node)) setSuspenso(false);
    };
    const aoTeclar = (e: KeyboardEvent) => e.key === "Escape" && setSuspenso(false);
    document.addEventListener("pointerdown", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [suspenso]);

  const fechar = () => {
    setAberto(false);
    setSuspenso(false);
  };

  return (
    <div className="sticky top-3.5 z-50 mt-3.5 px-4 print:hidden">
      <nav
        aria-label="Menu principal"
        className={`mx-auto flex max-w-[1080px] items-center justify-between gap-4 rounded-full lg:grid lg:grid-cols-[1fr_auto_1fr] py-2 pl-[18px] pr-2 shadow-[inset_0_0_0_1px_rgba(13,27,42,.08),0_10px_30px_-14px_rgba(13,27,42,.25)] backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300 ${rolou ? "bg-white/90" : "bg-white/60"}`}
      >
        <Link href="/" aria-label="MCont, início" className="justify-self-start">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1.5 rounded-full bg-marinho/[0.04] p-1 shadow-[inset_0_0_0_1px_rgba(13,27,42,.06)] lg:flex">
          {navegacao.map((item) =>
            "itens" in item ? (
              <li key={item.rotulo} ref={refSuspenso} className="relative" onMouseEnter={() => setSuspenso(true)} onMouseLeave={() => setSuspenso(false)}>
                <button
                  type="button"
                  aria-expanded={suspenso}
                  aria-controls="menu-ferramentas"
                  onClick={() => setSuspenso((v) => !v)}
                  className={`${itemMenu} ${item.itens.some((f) => f.href === caminho) ? "bg-white shadow-[0_2px_8px_-3px_rgba(13,27,42,.25)]" : ""} ${suspenso ? "bg-white" : ""}`}
                >
                  {item.rotulo}
                  <Chevron aberto={suspenso} />
                </button>
                <AnimatePresence>
                  {suspenso && (
                    <motion.div
                      id="menu-ferramentas"
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-full w-[300px] -translate-x-1/2 pt-2.5"
                    >
                      <ul className="rounded-[20px] bg-white p-2 shadow-[inset_0_0_0_1px_rgba(13,27,42,.08),0_20px_44px_-18px_rgba(13,27,42,.4)]">
                        {item.itens.map((f) => (
                          <li key={f.href}>
                            <Link
                              href={f.href}
                              onClick={fechar}
                              aria-current={f.href === caminho ? "page" : undefined}
                              className="flex flex-col gap-0.5 rounded-bloco px-3.5 py-3 transition-colors hover:bg-fundo aria-[current=page]:bg-fundo"
                            >
                              <span className="text-sm font-bold text-noite">{f.rotulo}</span>
                              <span className="text-[12.5px] text-grafite">{f.descricao}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={item.rotulo}>
                <Link
                  href={item.href}
                  aria-current={item.href === caminho ? "page" : undefined}
                  className={`${itemMenu} aria-[current=page]:bg-white aria-[current=page]:shadow-[0_2px_8px_-3px_rgba(13,27,42,.25)]`}
                >
                  {item.rotulo}
                </Link>
              </li>
            ),
          )}
        </ul>

        <div className="flex items-center justify-self-end gap-2">
          <Link href={empresa.areaClienteUrl} className="hidden h-[42px] items-center whitespace-nowrap rounded-full bg-nevoa px-[18px] text-sm font-bold text-noite hover:bg-[#dbe3ec] lg:inline-flex">
            Área do cliente
          </Link>
          <a
            href={linkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale com um contador no WhatsApp"
            className="hidden h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-marinho px-[18px] text-sm font-bold text-white hover:bg-noite sm:inline-flex"
          >
            <IconeWhatsApp size={16} />
            Fale com um contador
          </a>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="grid h-11 w-11 place-items-center rounded-full bg-nevoa text-noite lg:hidden"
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
            className="mx-auto mt-2 max-w-[1080px] rounded-[22px] bg-white/95 p-2.5 shadow-[0_16px_40px_-16px_rgba(13,27,42,.35)] backdrop-blur-xl lg:hidden"
          >
            {navegacao.map((item) =>
              "itens" in item ? (
                <div key={item.rotulo} className="px-1 py-1.5">
                  <span className="rotulo block px-3 pb-1.5 pt-2">{item.rotulo}</span>
                  {item.itens.map((f) => (
                    <Link key={f.href} href={f.href} onClick={fechar} className="flex flex-col rounded-bloco px-3 py-2.5 hover:bg-fundo">
                      <span className="font-semibold text-noite">{f.rotulo}</span>
                      <span className="text-[13px] text-grafite">{f.descricao}</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <Link key={item.rotulo} href={item.href} onClick={fechar} className="block rounded-bloco px-4 py-3.5 font-semibold text-noite hover:bg-fundo">
                  {item.rotulo}
                </Link>
              ),
            )}
            <Link href={empresa.areaClienteUrl} onClick={fechar} className="block rounded-bloco px-4 py-3.5 font-semibold text-noite hover:bg-fundo">
              Área do cliente
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
