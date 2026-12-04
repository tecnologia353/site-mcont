"use client";

import { useId } from "react";
import { formatarReais, lerValor } from "@/lib/folha";

/** Peças de formulário e resultado compartilhadas pelas calculadoras de folha. */

const caixa =
  "h-12 w-full min-w-0 rounded-item border border-borda bg-fundo px-3.5 font-medium tabular-nums text-noite transition-[border-color,box-shadow] focus:border-marinho focus:shadow-[0_0_0_3px_rgba(0,48,100,.15)] focus:outline-none";

export function Rotulo({ htmlFor, children, ajuda }: { htmlFor: string; children: React.ReactNode; ajuda?: string }) {
  return (
    <span className="flex flex-col gap-0.5">
      <label htmlFor={htmlFor} className="text-[13.5px] font-bold text-noite">
        {children}
      </label>
      {ajuda && <span className="text-[12.5px] leading-snug text-grafite">{ajuda}</span>}
    </span>
  );
}

/** Campo em reais: aceita "3.500,50", formata ao sair do campo. */
export function CampoReais({
  rotulo,
  ajuda,
  valor,
  onChange,
  destaque,
}: {
  rotulo: string;
  ajuda?: string;
  valor: string;
  onChange: (v: string) => void;
  destaque?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda={ajuda}>
        {rotulo}
      </Rotulo>
      <div className="relative">
        <span aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-grafite">
          R$
        </span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0,00"
          value={valor}
          onChange={(e) => onChange(e.target.value)}
          onBlur={(e) => {
            const n = lerValor(e.target.value);
            onChange(n ? n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "");
          }}
          className={`${caixa} pl-10 ${destaque ? "h-14 text-[20px] font-bold" : ""}`}
        />
      </div>
    </div>
  );
}

/** Contador de dependentes com botões − e +. */
export function CampoDependentes({ valor, onChange }: { valor: number; onChange: (v: number) => void }) {
  const id = useId();
  const botao =
    "grid h-12 w-12 flex-none place-items-center rounded-item bg-nevoa text-[20px] font-bold text-noite transition-colors hover:bg-[#dbe3ec] disabled:opacity-40";
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda="Filhos, cônjuge e outros dependentes para o Imposto de Renda.">
        Dependentes
      </Rotulo>
      <div className="flex gap-2">
        <button type="button" className={botao} onClick={() => onChange(Math.max(0, valor - 1))} disabled={valor === 0} aria-label="Remover dependente">
          −
        </button>
        <input
          id={id}
          type="number"
          min={0}
          max={20}
          inputMode="numeric"
          value={valor}
          onChange={(e) => onChange(Math.min(20, Math.max(0, Math.floor(Number(e.target.value) || 0))))}
          className={`${caixa} text-center`}
        />
        <button type="button" className={botao} onClick={() => onChange(Math.min(20, valor + 1))} aria-label="Adicionar dependente">
          +
        </button>
      </div>
    </div>
  );
}

/** Chave liga/desliga com texto explicativo. */
export function Chave({
  rotulo,
  ajuda,
  ligado,
  onChange,
}: {
  rotulo: string;
  ajuda?: string;
  ligado: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      onClick={() => onChange(!ligado)}
      className="flex w-full items-start justify-between gap-4 rounded-item bg-fundo px-4 py-3.5 text-left shadow-[inset_0_0_0_1px_var(--color-borda)]"
    >
      <span className="flex flex-col gap-0.5">
        <span className="text-[13.5px] font-bold text-noite">{rotulo}</span>
        {ajuda && <span className="text-[12.5px] leading-snug text-grafite">{ajuda}</span>}
      </span>
      <span className={`relative mt-0.5 h-6 w-[42px] flex-none rounded-full transition-colors duration-300 ${ligado ? "bg-marinho" : "bg-borda"}`}>
        <span
          className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-[left] duration-300 ease-mcont ${ligado ? "left-[21px]" : "left-[3px]"}`}
        />
      </span>
    </button>
  );
}

/** Linha do demonstrativo: rótulo, detalhe opcional e valor. */
export function Linha({
  rotulo,
  detalhe,
  valor,
  tipo = "neutro",
}: {
  rotulo: string;
  detalhe?: string;
  valor: number;
  tipo?: "provento" | "desconto" | "neutro";
}) {
  const sinal = tipo === "desconto" && valor > 0 ? "− " : "";
  const cor = tipo === "desconto" && valor > 0 ? "text-[#b4232a]" : tipo === "provento" ? "text-noite" : "text-grafite";
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-borda py-3 last:border-b-0">
      <dt className="flex flex-col">
        <span className="text-[14.5px] font-semibold text-noite">{rotulo}</span>
        {detalhe && <span className="text-[12.5px] text-grafite">{detalhe}</span>}
      </dt>
      <dd className={`whitespace-nowrap font-marca text-[15px] font-bold tabular-nums ${cor}`}>
        {sinal}
        {formatarReais(valor)}
      </dd>
    </div>
  );
}

export const porcento = (v: number) => `${(v * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;

/** Cartão branco do formulário e do demonstrativo. */
export function Cartao({ titulo, children, acao }: { titulo: string; children: React.ReactNode; acao?: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-[inset_0_0_0_1px_var(--color-borda),var(--shadow-suave)] print:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-borda px-5 py-4">
        <span className="rotulo">{titulo}</span>
        {acao}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export function BotaoImprimir() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-marinho px-4 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-noite print:hidden"
    >
      <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M4 1h8v4H4zM2 6h12a1 1 0 0 1 1 1v5h-3v3H4v-3H1V7a1 1 0 0 1 1-1zm3 4v4h6v-4z" />
      </svg>
      Imprimir
    </button>
  );
}

/** Destaque do valor líquido no topo do demonstrativo. */
export function Destaque({ rotulo, valor, apoio }: { rotulo: string; valor: number; apoio: string }) {
  return (
    <div className="rounded-card bg-marinho p-5 text-white" aria-live="polite">
      <span className="text-[13px] text-azul-claro">{rotulo}</span>
      <strong className="mt-1 block font-marca text-[clamp(30px,4vw,42px)] font-extrabold leading-tight tabular-nums">
        {formatarReais(valor)}
      </strong>
      <span className="text-[12.5px] text-texto-claro">{apoio}</span>
    </div>
  );
}

/** Campo numérico simples (dias, horas, percentuais) com sufixo opcional. */
export function CampoNumero({
  rotulo,
  ajuda,
  valor,
  onChange,
  sufixo,
  min = 0,
  max,
  passo = 1,
}: {
  rotulo: string;
  ajuda?: string;
  valor: number;
  onChange: (v: number) => void;
  sufixo?: string;
  min?: number;
  max?: number;
  passo?: number;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda={ajuda}>
        {rotulo}
      </Rotulo>
      <div className="relative">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={passo}
          value={Number.isFinite(valor) ? valor : 0}
          onChange={(e) => {
            const n = Number(e.target.value.replace(",", "."));
            const limpo = Number.isFinite(n) ? n : 0;
            onChange(Math.min(max ?? Infinity, Math.max(min, limpo)));
          }}
          className={`${caixa} ${sufixo ? "pr-16" : ""}`}
        />
        {sufixo && (
          <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[13px] font-semibold text-grafite">
            {sufixo}
          </span>
        )}
      </div>
    </div>
  );
}

/** Converte "10:30", "10h30" ou "10,5" em horas decimais (10,5). */
export function lerHoras(texto: string): number {
  const t = texto.trim();
  if (!t) return 0;
  const hm = t.match(/^(\d+)\s*[:h]\s*(\d{0,2})$/i);
  if (hm) return Number(hm[1]) + Math.min(59, Number(hm[2] || 0)) / 60;
  const n = Number(t.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const formatarHoras = (h: number) => {
  const min = Math.round(h * 60);
  return `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}`;
};

/** Campo de horas no formato hh:mm (aceita também decimal). */
export function CampoHoras({
  rotulo,
  ajuda,
  valor,
  onChange,
}: {
  rotulo: string;
  ajuda?: string;
  valor: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda={ajuda}>
        {rotulo}
      </Rotulo>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="00:00"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => {
          const h = lerHoras(e.target.value);
          if (!h) return onChange("");
          const min = Math.round(h * 60);
          onChange(`${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`);
        }}
        className={caixa}
      />
    </div>
  );
}

/** Grupo de opções exclusivas, em botões lado a lado. */
export function Opcoes<T extends string>({
  rotulo,
  ajuda,
  valor,
  onChange,
  opcoes,
}: {
  rotulo: string;
  ajuda?: string;
  valor: T;
  onChange: (v: T) => void;
  opcoes: readonly { valor: T; rotulo: string }[];
}) {
  const id = useId();
  return (
    <div role="radiogroup" aria-labelledby={id} className="flex flex-col gap-2">
      <span className="flex flex-col gap-0.5">
        <span id={id} className="text-[13.5px] font-bold text-noite">
          {rotulo}
        </span>
        {ajuda && <span className="text-[12.5px] leading-snug text-grafite">{ajuda}</span>}
      </span>
      <div className="flex flex-wrap gap-1.5 rounded-item bg-fundo p-1.5 shadow-[inset_0_0_0_1px_var(--color-borda)]">
        {opcoes.map((o) => {
          const ativo = o.valor === valor;
          return (
            <button
              key={o.valor}
              type="button"
              role="radio"
              aria-checked={ativo}
              onClick={() => onChange(o.valor)}
              className={`min-h-10 flex-1 whitespace-nowrap rounded-[10px] px-3 text-[13.5px] font-bold transition-colors duration-200 ${
                ativo ? "bg-marinho text-white" : "text-noite hover:bg-nevoa"
              }`}
            >
              {o.rotulo}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Bloco "Como o cálculo foi feito", recolhido por padrão. */
export function ComoCalculado({ children }: { children: React.ReactNode }) {
  return (
    <details className="mt-4 rounded-item bg-fundo px-4 py-3 text-[13.5px] text-grafite">
      <summary className="cursor-pointer font-bold text-noite marker:text-azul">Como o cálculo foi feito</summary>
      <div className="mt-3 flex flex-col gap-3 leading-relaxed">{children}</div>
    </details>
  );
}

/** Quadro secundário com título e linhas (ex.: custo para a empresa). */
export function Quadro({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-item bg-fundo px-4 py-3">
      <span className="rotulo">{titulo}</span>
      <dl className="mt-1">{children}</dl>
    </div>
  );
}

/** Aviso curto dentro do demonstrativo. */
export function Nota({ children, tom = "neutro" }: { children: React.ReactNode; tom?: "neutro" | "alerta" }) {
  return (
    <p
      className={`mt-4 rounded-item px-4 py-3 text-[13px] leading-relaxed ${
        tom === "alerta" ? "bg-[#fdf1e7] text-[#7a3d0c]" : "bg-fundo text-grafite"
      }`}
    >
      {children}
    </p>
  );
}

/** Campo de data nativo (valor no formato AAAA-MM-DD). */
export function CampoData({
  rotulo,
  ajuda,
  valor,
  onChange,
}: {
  rotulo: string;
  ajuda?: string;
  valor: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda={ajuda}>
        {rotulo}
      </Rotulo>
      <input id={id} type="date" value={valor} onChange={(e) => onChange(e.target.value)} className={caixa} />
    </div>
  );
}

/** Lista de seleção nativa, para muitas opções. */
export function CampoSelecao<T extends string>({
  rotulo,
  ajuda,
  valor,
  onChange,
  opcoes,
}: {
  rotulo: string;
  ajuda?: string;
  valor: T;
  onChange: (v: T) => void;
  opcoes: readonly { valor: T; rotulo: string }[];
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Rotulo htmlFor={id} ajuda={ajuda}>
        {rotulo}
      </Rotulo>
      <select id={id} value={valor} onChange={(e) => onChange(e.target.value as T)} className={`${caixa} cursor-pointer`}>
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>
    </div>
  );
}
