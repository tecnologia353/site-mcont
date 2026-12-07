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
export const IconeInstagram = ({ size = 18, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
);
export const IconeMenu = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconeFechar = ({ size = 20, className }: P) => (
  <svg {...base(size)} strokeWidth={2} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconeRelogio = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconeCarteira = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" /><path d="M16 14h.01" /></svg>
);
export const IconeMaleta = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20" /></svg>
);
export const IconeLampada = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M9 18h6M10 22h4" /><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z" /></svg>
);

export const IconeSol = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
export const IconeRecibo = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M5 2v20l3-2 2 2 2-2 2 2 2-2 3 2V2l-3 2-2-2-2 2-2-2-2 2z" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>
);
export const IconeEquipe = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>
);
export const IconeGuardaChuva = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M22 12a10 10 0 0 0-20 0z" /><path d="M12 12v7a2 2 0 0 0 4 0" /></svg>
);
export const IconeCasa = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9v12h14V9" /><path d="M10 21v-6h4v6" /></svg>
);
export const IconeCronometro = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="14" r="8" /><path d="M12 10v4l2 2M10 2h4M12 2v4" /></svg>
);
export const IconeDocumento = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></svg>
);
export const IconeCalendario = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 15h2M14 15h2" /></svg>
);
export const IconeCalculadora = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v4M8 19h.01M12 19h.01" /></svg>
);

export const IconePorcentagem = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><path d="M19 5 5 19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></svg>
);

export const IconeAlarme = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3" /></svg>
);

export const IconeMoedas = ({ size = 22, className }: P) => (
  <svg {...base(size)} className={className}><ellipse cx="9" cy="6" rx="6" ry="3" /><path d="M3 6v4c0 1.66 2.69 3 6 3s6-1.34 6-3V6" /><path d="M3 10v4c0 1.66 2.69 3 6 3 1.1 0 2.13-.15 3-.4" /><ellipse cx="17" cy="15" rx="4.5" ry="2.2" /><path d="M12.5 15v3c0 1.2 2 2.2 4.5 2.2s4.5-1 4.5-2.2v-3" /></svg>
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
