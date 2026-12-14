import Link from "next/link";
import { empresa, ferramentas, navegacao, servicos, unidades, linkWhatsApp } from "@/content/site";
import { Logo } from "@/components/ui/logo";

export function Rodape() {
  const whats = linkWhatsApp();
  const colunas = [
    {
      titulo: "Navegação",
      links: navegacao.flatMap((n) => ("href" in n ? [{ rotulo: n.rotulo, href: n.href }] : [])),
    },
    {
      titulo: "Ferramentas",
      links: ferramentas.map((f) => ({ rotulo: f.rotulo, href: f.href })),
    },
    {
      titulo: "Serviços",
      links: [
        { rotulo: "Abrir empresa em São José do Rio Preto", href: "/abrir-empresa-sao-jose-do-rio-preto/" },
        ...servicos.map((s) => ({ rotulo: s.titulo, href: "/#servicos" })),
      ],
    },
  ];

  return (
    <footer className="bg-noite text-[14px] text-texto-claro">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 sm:grid-cols-3 lg:grid-cols-[1.3fr_.6fr_.9fr_.9fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label="MCont, voltar ao início" className="self-start">
            <Logo variante="branco" />
          </Link>
          <p className="max-w-[34ch]">{empresa.slogan}</p>
          <p className="text-[13px] text-texto-claro/80">{empresa.valores}</p>
        </div>

        {colunas.map((c) => (
          <nav key={c.titulo} aria-label={c.titulo}>
            <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white">{c.titulo}</h2>
            <ul className="flex flex-col gap-2.5">
              {c.links.map((l) => (
                <li key={l.rotulo}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.rotulo}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white">Unidades e contato</h2>
          <ul className="flex flex-col gap-4">
            {unidades.map((u) => (
              <li key={u.cidade}>
                <a href={u.mapa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  <b className="block font-semibold text-white">{u.cidade}</b>
                  {u.endereco}
                </a>
              </li>
            ))}
            <li className="flex flex-col gap-1">
              <a href={whats} {...(whats.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="transition-colors hover:text-white">
                WhatsApp {empresa.whatsapp}
              </a>
              <a href={empresa.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                Instagram {empresa.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[12px]">
          <span>
            {empresa.nomeFormal} · CNPJ {empresa.cnpj} · CRC {empresa.crc}
          </span>
          <Link href="#topo" className="transition-colors hover:text-white">
            Voltar ao topo ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
