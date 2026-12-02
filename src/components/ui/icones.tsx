import type { IconeServico } from "@/content/site";

/** Ícones no estilo Lucide (traço 1,8 px), como pede o design system. */
type P = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const IconeSeta = ({ size = 16, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconeWhatsApp = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" /></svg>
);
export const IconeEscudo = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
);
export const IconePino = ({ size = 16, className }: P) => (
  <svg {...base(size)} className={className}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>
);
export const IconeMenu = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconeFechar = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);

const servico: Record<IconeServico, React.ReactNode> = {
  fiscal: <><path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" /></>,
  contabil: <><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h8M8 14h4" /></>,
  pessoal: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
  societario: <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />,
  financeiro: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /><path d="M6 12h.01M18 12h.01" /></>,
  mei: <><rect x="1" y="3" width="15" height="13" /><path d="M16 8h4l3 3v5h-7V8z" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>,
};

export const IconeDeServico = ({ nome, size = 22 }: { nome: IconeServico; size?: number }) => (
  <svg {...base(size)}>{servico[nome]}</svg>
);
