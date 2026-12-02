import { renderOgImage } from "@/components/seo/og-card";

export const alt =
  "MCONT Assessoria Contábil — Contabilidade de confiança, perto de você. Rio Preto e Jaci · SP";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(size);
}
