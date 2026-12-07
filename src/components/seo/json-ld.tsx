import { empresa, servicos, unidades } from "@/content/site";
import { SITE_URL } from "./site-url";

/** Filtra campos ainda marcados como placeholder entre [colchetes] em site.ts. */
function valorReal(valor?: string): string | undefined {
  if (!valor) return undefined;
  const limpo = valor.trim();
  if (!limpo || limpo.startsWith("[")) return undefined;
  return limpo;
}

/** Dados estruturados Schema.org (AccountingService / LocalBusiness) da MCont. */
export function JsonLd() {
  const telefone = valorReal(empresa.whatsapp);
  const cnpj = valorReal(empresa.cnpj);
  const crc = valorReal(empresa.crc);

  const unidadesValidas = unidades.map((u) => {
    const endereco = valorReal(u.endereco);
    return {
      "@type": ["AccountingService", "LocalBusiness"],
      name: `${empresa.nomeFormal} — ${u.curto}`,
      url: `${SITE_URL}/`,
      hasMap: u.mapa,
      ...(telefone ? { telephone: telefone } : {}),
      address: {
        "@type": "PostalAddress",
        ...(endereco ? { streetAddress: endereco } : {}),
        ...(u.cep ? { postalCode: u.cep } : {}),
        addressLocality: u.cidade,
        addressRegion: "SP",
        addressCountry: "BR",
      },
    };
  });

  const sede = unidadesValidas[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["AccountingService", "LocalBusiness"],
    "@id": `${SITE_URL}/#organizacao`,
    name: empresa.nomeFormal,
    alternateName: empresa.nome,
    description: `${empresa.slogan} ${empresa.valores}`,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/og-image.png`,
    logo: `${SITE_URL}/marca/logo-mcont.png`,
    ...(telefone ? { telephone: telefone } : {}),
    ...(cnpj ? { taxID: cnpj } : {}),
    ...(crc
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "CRC",
            value: crc,
          },
        }
      : {}),
    ...(sede ? { address: sede.address, hasMap: sede.hasMap } : {}),
    department: unidadesValidas,
    areaServed: [
      ...unidades.map((u) => ({
        "@type": "City",
        name: u.cidade,
        containedInPlace: {
          "@type": "State",
          name: "São Paulo",
        },
      })),
      {
        "@type": "AdministrativeArea",
        name: "Região Metropolitana de São José do Rio Preto",
      },
    ],
    sameAs: [empresa.instagramUrl, valorReal(empresa.perfilGoogleUrl)].filter(Boolean),
    makesOffer: servicos.map((servico) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: servico.titulo,
        description: servico.texto,
      },
    })),
  };

  // Nome do site nos resultados de busca ("MCont" em vez do domínio).
  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#site`,
    name: empresa.nome,
    alternateName: [empresa.nomeFormal, "MCONT"],
    url: `${SITE_URL}/`,
    inLanguage: "pt-BR",
    publisher: { "@id": `${SITE_URL}/#organizacao` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([jsonLd, site]).replace(/</g, "\\u003c"),
      }}
    />
  );
}
