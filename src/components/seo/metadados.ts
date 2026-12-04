import type { Metadata } from "next";
import { OG_IMAGE } from "./site-url";

/** Metadados padrão de uma página interna (canônica, Open Graph e Twitter/X). */
export function metadadosPagina({ titulo, descricao, caminho }: { titulo: string; descricao: string; caminho: string }): Metadata {
  const tituloSocial = `${titulo} | MCont`;
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "MCONT Assessoria Contábil",
      url: caminho,
      title: tituloSocial,
      description: descricao,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: tituloSocial, description: descricao, images: [OG_IMAGE] },
  };
}
