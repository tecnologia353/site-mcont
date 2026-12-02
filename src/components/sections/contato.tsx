import { empresa, unidades, linkWhatsApp } from "@/content/site";
import { Aurora } from "@/components/ui/aurora";
import { Botao } from "@/components/ui/botao";
import { IconeWhatsApp } from "@/components/ui/icones";

export function Contato() {
  const linhas = [
    ["WhatsApp", empresa.whatsapp],
    ...unidades.map((u) => [u.curto, u.endereco]),
    ["Instagram", empresa.instagram],
  ];
  return (
    <section id="contato" aria-labelledby="h-cta" className="relative isolate overflow-hidden bg-noite py-[clamp(64px,9vw,112px)] text-white">
      <Aurora tom="noite" />
      <div className="relative z-[2] mx-auto grid max-w-[1200px] items-center gap-10 px-5 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <span className="rotulo text-texto-claro">Contato</span>
          <h2 id="h-cta" className="mt-3.5 font-titulo text-[clamp(36px,5.4vw,64px)] font-normal leading-[1.08] tracking-[-0.035em]">
            Vamos conversar sobre a <span className="text-azul-claro">sua empresa?</span>
          </h2>
          <p className="mt-[18px] max-w-[46ch] text-[#c9d3df]">
            Chame no WhatsApp ou visite uma das unidades. Um contador responde e explica os próximos passos.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Botao href={linkWhatsApp()} variante="ouro">
              <IconeWhatsApp />
              Fale com um contador
            </Botao>
            <Botao href={empresa.areaClienteUrl} variante="vidro">
              Área do cliente
            </Botao>
          </div>
        </div>
        <dl className="flex flex-col rounded-[24px] bg-white/[0.06] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,.12)] backdrop-blur-md">
          {linhas.map(([rotulo, valor]) => (
            <div key={rotulo} className="flex items-center justify-between gap-3 border-b border-white/10 py-3 text-sm text-[#c9d3df] last:border-b-0">
              <dt>{rotulo}</dt>
              <dd className="select-all text-right text-[15px] font-bold text-white">{valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
