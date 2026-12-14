/**
 * URL canônica base do site (sem barra final).
 * Pode ser sobrescrita em build com NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mcont.com.br").replace(/\/+$/, "");

/** Cartão social usado em Open Graph e Twitter/X (gerado por src/app/og-image.png/route.tsx). */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "MCONT Assessoria Contábil — Contabilidade de confiança, perto de você. São José do Rio Preto e Jaci · SP",
};
