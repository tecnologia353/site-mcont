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
    sameAs: [empresa.instagramUrl],
    makesOffer: servicos.map((servico) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: servico.titulo,
        description: servico.texto,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
