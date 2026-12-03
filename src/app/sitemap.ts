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
      url: `${SITE_URL}/calculadora-de-jornada/`,
      lastModified: "2026-12-02",
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}

// Exportação estática: arquivo gerado durante o build.
export const dynamic = "force-static";
