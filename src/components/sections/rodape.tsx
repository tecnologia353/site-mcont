import Link from "next/link";
import { empresa } from "@/content/site";
import { Logo } from "@/components/ui/logo";

export function Rodape() {
  return (
    <footer className="border-t border-white/[0.08] bg-noite py-10 text-[13px] text-texto-claro">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-5">
        <Link href="#topo" aria-label="MCont, voltar ao início">
          <Logo variante="branco" />
        </Link>
        <span>
          {empresa.nomeFormal} · CNPJ {empresa.cnpj} · CRC {empresa.crc}
        </span>
      </div>
    </footer>
  );
}
