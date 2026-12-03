import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportação estática para hospedagem Plesk (httpdocs), sem Node.js no servidor.
  output: "export",
  // Gera /rota/index.html, servido nativamente pelo Apache/Nginx do Plesk.
  trailingSlash: true,
  // Sem servidor de otimização de imagens: next/image serve os arquivos originais.
  images: {
    unoptimized: true,
  },
  // cacheComponents/partialPrefetching foram desativados: dependem de servidor Node.js
  // e são incompatíveis com `dynamic = "force-static"`, exigido pela exportação estática
  // em robots.txt, sitemap.xml e imagens Open Graph. Reative-os só se voltar a usar `next start`.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
