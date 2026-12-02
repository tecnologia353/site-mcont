# Tarefa do Antigravity: SEO técnico e página 404 do site da MCont

Você está no projeto do site da **MCONT Assessoria Contábil** (São José do Rio Preto e Jaci, SP).
Leia `README.md`, `AGENTS.md`, `src/content/site.ts`, `src/app/layout.tsx` e `src/app/globals.css`.
Quem coordena é o Claude Code (Terminal 1).

**Atenção (AGENTS.md):** este projeto usa Next.js 16.4, com APIs diferentes das que você conhece.
Antes de escrever cada arquivo, leia o guia correspondente em `node_modules/next/dist/docs/`
(metadata, sitemap, robots, opengraph-image, not-found) e siga as convenções de lá.

## Arquivos que são seus (só mexa nestes)

- `src/app/layout.tsx` (somente `metadata`, `viewport` e a inclusão do JSON-LD; não troque fontes nem providers)
- `src/app/sitemap.ts` (novo)
- `src/app/robots.ts` (novo)
- `src/app/opengraph-image.tsx` (novo) — e `twitter-image` se o guia recomendar
- `src/app/not-found.tsx` (novo)
- `src/components/seo/` (novo, ex.: `json-ld.tsx`)

**Não edite** `src/content/site.ts`, `src/app/page.tsx`, `src/components/sections/*`, `src/components/ui/*`,
`globals.css` nem nada em `public/imagens/` — o Claude e o Codex estão trabalhando neles agora.
Pode **ler e importar** de `src/content/site.ts` (`empresa`, `unidades`, `servicos`).

## O que fazer

1. **Metadata completa** em `layout.tsx`: `metadataBase` (use a constante `SITE_URL` = `process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mcontcontabil.com.br"`, com comentário de que o domínio é provisório), title template (`%s | MCont Assessoria Contábil`), description, keywords locais (contabilidade em São José do Rio Preto, contador em Jaci, abrir empresa Rio Preto, contador MEI caminhoneiro…), `openGraph` (locale `pt_BR`, type website), `twitter`, `alternates.canonical`, `robots`, `viewport.themeColor` `#0d1b2a`.
2. **JSON-LD** (`AccountingService` / `LocalBusiness`) com as duas unidades de `unidades` (endereço, cidade, `addressRegion: "SP"`, `addressCountry: "BR"`), `areaServed`, `sameAs` com o Instagram, e `makesOffer` a partir de `servicos`. Campos que hoje estão como placeholder em `[colchetes]` (telefone, CNPJ) **não** devem ir para o JSON-LD enquanto forem placeholder: filtre os que começam com `[`.
3. **`sitemap.ts`** e **`robots.ts`** usando `SITE_URL`.
4. **`opengraph-image.tsx`** 1200×630 gerado com `ImageResponse`: fundo `#0d1b2a` com brilho azul suave, título "Contabilidade de confiança, perto de você." (trecho "perto de você." em `#7fb8e6`), "MCONT Assessoria Contábil" e "Rio Preto e Jaci · SP". Sem dependência externa de fonte se o guia não indicar como.
5. **`not-found.tsx`**: página 404 no visual do site (fundo `bg-noite`, classe `grao`, tipografia leve como os títulos `font-titulo font-normal tracking-[-0.035em]`), texto curto em português e botões para a página inicial e para o WhatsApp/contato (`/#contato`). Reaproveite `Logo` e `Botao` de `src/components/ui/` (só importar).
6. Rode `npx tsc --noEmit` e `npm run lint` e corrija o que for seu. **Não rode `npm run build` nem `npm run dev`** (o Claude cuida disso para não haver dois servidores).

## Quando terminar

Crie `tarefas/PRONTO-antigravity.md` com: arquivos criados/alterados, decisões tomadas, e qualquer
pendência (ex.: domínio definitivo, telefone). Escreva em português, frases curtas.
