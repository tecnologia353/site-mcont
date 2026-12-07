import Link from "next/link";
import { Navbar } from "@/components/sections/navbar";
import { Rodape } from "@/components/sections/rodape";
import { WhatsAppFlutuante } from "@/components/ui/whatsapp-flutuante";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { IconeSeta, IconeWhatsApp } from "@/components/ui/icones";
import { empresa, ferramentas, linkWhatsApp } from "@/content/site";
import { SITE_URL } from "@/components/seo/site-url";

/** Ligações por assunto entre as calculadoras (quem usa uma costuma precisar destas). */
const ligacoes: Record<string, string[]> = {
  "/calculadora-rescisao/": ["/simulador-aviso-previo/", "/calculadora-de-ferias/", "/calculadora-seguro-desemprego/"],
  "/simulador-aviso-previo/": ["/calculadora-rescisao/", "/calculadora-seguro-desemprego/", "/calculadora-de-ferias/"],
  "/calculadora-de-ferias/": ["/calculadora-salario-liquido/", "/calculadora-rescisao/", "/calculadora-horas-extras/"],
  "/calculadora-seguro-desemprego/": ["/calculadora-rescisao/", "/simulador-aviso-previo/", "/calculadora-salario-liquido/"],
  "/calculadora-salario-liquido/": ["/calculadora-de-ferias/", "/calculadora-horas-extras/", "/calculadora-custo-funcionario/"],
  "/calculadora-horas-extras/": ["/calculadora-de-jornada/", "/calculadora-salario-liquido/", "/calculadora-de-ferias/"],
  "/calculadora-de-jornada/": ["/calculadora-horas-extras/", "/calculadora-salario-liquido/", "/calculadora-custo-funcionario/"],
  "/calculadora-custo-funcionario/": ["/calculadora-salario-liquido/", "/calculadora-simples-nacional/", "/calculadora-pro-labore/"],
  "/calculadora-intermitente/": ["/calculadora-salario-liquido/", "/calculadora-de-ferias/", "/calculadora-rescisao/"],
  "/calculadora-pro-labore/": ["/calculadora-simples-nacional/", "/calculadora-lucro-presumido/", "/calculadora-irpf-minimo/"],
  "/calculadora-simples-nacional/": ["/calculadora-lucro-presumido/", "/calculadora-pro-labore/", "/calculadora-custo-funcionario/"],
  "/calculadora-lucro-presumido/": ["/calculadora-simples-nacional/", "/calculadora-pro-labore/", "/calculadora-irpf-minimo/"],
  "/calculadora-irpf-minimo/": ["/calculadora-pro-labore/", "/calculadora-ir-aluguel/", "/calculadora-lucro-presumido/"],
  "/calculadora-ir-aluguel/": ["/calculadora-irpf-minimo/", "/calculadora-rpa/", "/calculadora-pro-labore/"],
  "/calculadora-rpa/": ["/calculadora-pro-labore/", "/calculadora-custo-funcionario/", "/calculadora-ir-aluguel/"],
};

/** Até 3 ferramentas relacionadas: as ligadas por assunto e, na falta delas, as da mesma área. */
function relacionadas(caminho: string, area: string) {
  const outras = ferramentas.filter((f) => f.href !== caminho);
  const ligadas = (ligacoes[caminho] ?? []).flatMap((href) => outras.filter((f) => f.href === href));
  const resto = [...outras.filter((f) => f.area === area), ...outras.filter((f) => f.area !== area)];
  return [...new Set([...ligadas, ...resto])].slice(0, 3);
}

/** Dados estruturados da ferramenta: aplicativo web gratuito + trilha Início › Ferramentas › ferramenta. */
function JsonLdFerramenta({ nome, descricao, caminho }: { nome: string; descricao: string; caminho: string }) {
  const url = `${SITE_URL}${caminho}`;
  const dados = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: nome,
      description: descricao,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      provider: { "@id": `${SITE_URL}/#organizacao`, name: empresa.nomeFormal },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Ferramentas", item: `${SITE_URL}/ferramentas/` },
        { "@type": "ListItem", position: 3, name: nome, item: url },
      ],
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }}
    />
  );
}

/** Estrutura comum das páginas de ferramenta: topo, ferramenta, regras e chamada para o WhatsApp. */
export function PaginaFerramenta({
  caminho,
  area,
  titulo,
  destaque,
  descricao,
  selos,
  regras,
  aviso,
  chamada,
  children,
}: {
  /** Endereço da página, igual ao `href` da ferramenta em site.ts (ex.: "/calculadora-rescisao/"). */
  caminho: string;
  area: string;
  titulo: string;
  destaque: string;
  descricao: string;
  selos: readonly string[];
  regras: { titulo: string; texto: string }[];
  aviso: string;
  chamada: { titulo: string; destaque: string; texto: string; mensagem: string; botao: string };
  children: React.ReactNode;
}) {
  const ferramenta = ferramentas.find((f) => f.href === caminho);
  const nome = ferramenta?.rotulo ?? `${titulo} ${destaque}`.replace(/\.$/, "");
  const outras = relacionadas(caminho, area);

  return (
    <>
      <JsonLdFerramenta nome={nome} descricao={ferramenta?.resumo ?? descricao} caminho={caminho} />
      <Navbar />
      <main id="topo">
        <section
          aria-labelledby="h-ferramenta"
          className="relative isolate -mt-[86px] overflow-hidden bg-noite pb-[clamp(56px,8vw,96px)] pt-[150px] text-white print:hidden"
        >
          <Aurora tom="noite" />
          <div className="relative z-[2] mx-auto flex max-w-[1200px] flex-col items-start px-5">
            <span className="rotulo text-texto-claro">
              <Link href="/ferramentas/" className="underline-offset-4 transition-colors hover:text-white hover:underline">
                Ferramentas
              </Link>
              · {area}
            </span>
            <h1
              id="h-ferramenta"
              className="mt-4 max-w-[18ch] font-titulo text-[clamp(38px,6vw,72px)] font-normal leading-[1.05] tracking-[-0.04em]"
            >
              {titulo} <span className="text-azul-claro">{destaque}</span>
            </h1>
            <p className="mt-5 max-w-[60ch] text-[clamp(16px,1.5vw,18px)] leading-relaxed text-[#c9d3df]">{descricao}</p>
            <ul className="mt-7 flex flex-wrap gap-2 text-[12px] font-semibold text-white/85">
              {selos.map((t) => (
                <li key={t} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 shadow-[inset_0_0_0_1px_rgba(255,255,255,.16)]">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="Calculadora" className="relative z-[3] mx-auto -mt-[clamp(28px,4vw,48px)] max-w-[1200px] px-5 print:mt-0">
          {/* título só para a impressão (não é um subtítulo da página) */}
          <p aria-hidden="true" className="hidden font-titulo text-[28px] text-marinho print:block">
            {titulo} {destaque} · MCONT
          </p>
          {children}
        </section>

        <section aria-labelledby="h-regras" className="mx-auto max-w-[1200px] px-5 py-[clamp(56px,8vw,96px)] print:hidden">
          <span className="rotulo">Como o cálculo funciona</span>
          <h2
            id="h-regras"
            className="mt-3.5 max-w-[22ch] font-titulo text-[clamp(28px,3.8vw,44px)] font-normal leading-[1.1] tracking-[-0.035em] text-marinho"
          >
            Entenda o cálculo: <span className="text-azul">{nome.charAt(0).toLowerCase() + nome.slice(1)}.</span>
          </h2>
          <ul className="mt-9 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {regras.map((r, i) => (
              <li key={r.titulo} className="rounded-card bg-white p-[22px] shadow-[inset_0_0_0_1px_var(--color-borda)]">
                <span className="font-marca text-[13px] font-extrabold text-azul">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-bold text-noite">{r.titulo}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-grafite">{r.texto}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[13px] text-grafite">{aviso}</p>

          {outras.length > 0 && (
            <nav aria-labelledby="h-relacionadas" className="mt-12">
              <h2 id="h-relacionadas" className="font-titulo text-[clamp(22px,2.4vw,28px)] font-normal tracking-[-0.03em] text-marinho">
                Calculadoras relacionadas
              </h2>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-3">
                {outras.map((f) => (
                  <li key={f.href}>
                    <Link
                      href={f.href}
                      className="group flex h-full flex-col gap-1 rounded-card bg-white p-[18px] shadow-[inset_0_0_0_1px_var(--color-borda)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_1px_var(--color-borda),var(--shadow-suave)]"
                    >
                      <span className="flex items-center justify-between gap-2 font-bold text-noite">
                        {f.rotulo}
                        <IconeSeta size={14} className="flex-none text-azul transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="text-[13px] text-grafite">{f.descricao}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="relative isolate mt-12 overflow-hidden rounded-[22px] bg-marinho px-[clamp(22px,4vw,48px)] py-[clamp(28px,4vw,44px)] text-white">
            <Aurora tom="noite" />
            <div className="relative z-[2] flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-[52ch]">
                <h2 className="font-titulo text-[clamp(24px,2.8vw,34px)] font-normal leading-[1.15] tracking-[-0.03em]">
                  {chamada.titulo} <span className="text-azul-claro">{chamada.destaque}</span>
                </h2>
                <p className="mt-2.5 text-[#c9d3df]">{chamada.texto}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Botao href={linkWhatsApp(chamada.mensagem)} variante="ouro">
                  <IconeWhatsApp />
                  {chamada.botao}
                </Botao>
                <Botao href="/ferramentas/" variante="vidro">
                  Outras ferramentas
                  <IconeSeta />
                </Botao>
              </div>
            </div>
          </div>
        </section>
      </main>
      <div className="print:hidden">
        <Rodape />
        <WhatsAppFlutuante />
      </div>
    </>
  );
}
