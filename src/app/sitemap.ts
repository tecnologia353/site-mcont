import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/seo/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: "2026-12-02",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/abrir-empresa-sao-jose-do-rio-preto/`,
      lastModified: "2026-12-14",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ferramentas/`,
      lastModified: "2026-12-04",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/calculadora-salario-liquido/`,
      lastModified: "2026-12-03",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-pro-labore/`,
      lastModified: "2026-12-03",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-de-jornada/`,
      lastModified: "2026-12-02",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-de-ferias/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-horas-extras/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-custo-funcionario/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-rpa/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-seguro-desemprego/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-ir-aluguel/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-rescisao/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/simulador-aviso-previo/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-simples-nacional/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-lucro-presumido/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-intermitente/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/calculadora-irpf-minimo/`,
      lastModified: "2026-12-04",
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}

// Exportação estática: arquivo gerado durante o build.
export const dynamic = "force-static";
