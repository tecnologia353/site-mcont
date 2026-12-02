# Entrega do Antigravity — SEO técnico e página 404

## Arquivos criados e alterados

- `src/app/layout.tsx` (alterado): adicionados `metadataBase`, `title` com template, `description`, `keywords` locais, `alternates.canonical`, `openGraph`, `twitter`, `robots`, `viewport.themeColor` (`#0d1b2a`) e inclusão do `<JsonLd />`. Fontes e `Providers` não foram modificados.
- `src/components/seo/site-url.ts` (criado): centraliza a constante `SITE_URL` (`process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mcontcontabil.com.br"`), com comentário indicando domínio provisório.
- `src/components/seo/json-ld.tsx` (criado): gera o `<script type="application/ld+json">` com `AccountingService` e `LocalBusiness`, incluindo as duas unidades (`unidades`), `areaServed`, `sameAs` (Instagram) e `makesOffer` (`servicos`), filtrando valores que começam com `[`.
- `src/components/seo/og-card.tsx` (criado): componente compartilhado do cartão `1200x630` gerado com `ImageResponse` (fundo `#0d1b2a`, brilho azul suave, título com destaque em `#7fb8e6`, marca e localização, sem fonte externa).
- `src/app/opengraph-image.tsx` (criado): imagem Open Graph usando `renderOgImage`.
- `src/app/twitter-image.tsx` (criado): imagem Twitter/X usando `renderOgImage`, conforme convenção do Next.js.
- `src/app/sitemap.ts` (criado): gera o `sitemap.xml` apontando para `SITE_URL`.
- `src/app/robots.ts` (criado): gera o `robots.txt` liberando `/` e indicando o `sitemap.xml`.
- `src/app/not-found.tsx` (criado): página 404 com fundo `bg-noite`, `Aurora` (com `.grao`), título em `font-titulo font-normal tracking-[-0.035em]` e botões (`Logo`, `Botao`) para `/` e `/#contato`.

## Decisões tomadas

- **Domínio em arquivo único (`site-url.ts`)**: `SITE_URL` ficou em `src/components/seo/site-url.ts` porque o App Router não permite exportar constantes extras de `layout.tsx`, evitando repetição entre `layout.tsx`, `sitemap.ts`, `robots.ts` e `json-ld.tsx`.
- **Unidades no JSON-LD**: a unidade de São José do Rio Preto entra como `address` principal e as duas unidades (`Rio Preto` e `Jaci`) aparecem em `department` com `PostalAddress` completo (`SP`, `BR`) e link de mapa.
- **Filtro de placeholders**: o helper `valorReal` ignora textos que começam com `[`, então `whatsapp`, `cnpj` e `crc` ficam fora do JSON-LD até receberem os dados reais em `src/content/site.ts`.
- **Sitemap determinístico**: `lastModified` usa data fixa (`"2026-12-02"`) em vez de `new Date()` por compatibilidade com `cacheComponents: true` em `next.config.ts`.
- **`twitter-image.tsx` compartilhando layout**: criado junto ao `opengraph-image.tsx` para gerar as tags `twitter:image` completas sem duplicar o JSX do cartão.

## Verificações

- `npm run lint`: passou sem erros.
- `npx tsc --noEmit`: falhou com `error TS5033` por permissão ao gravar `tsconfig.tsbuildinfo` (`EPERM`).
- `npx tsc --noEmit --incremental false`: passou sem erros de tipo.
- `npm run build` e `npm run dev`: não executados, conforme instrução.

## Pendências

- **Domínio definitivo**: confirmar o domínio oficial e configurar `NEXT_PUBLIC_SITE_URL` (hoje usa o provisório `https://www.mcontcontabil.com.br`).
- **WhatsApp, CNPJ e CRC**: preencher os valores reais em `src/content/site.ts` para que passem a aparecer automaticamente no JSON-LD.
- **Confirmação de endereços**: validar os endereços de São José do Rio Preto e Jaci antes da publicação.
