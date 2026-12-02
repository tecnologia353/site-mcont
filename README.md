# Site MCont

Site institucional da **MCONT Assessoria Contábil** (São José do Rio Preto e Jaci).

Direção visual: "Perto de você" (claro e humano), com toques de "Aurora Marinho": luz em movimento, menu de vidro, cards que acendem e títulos que surgem palavra a palavra. Cores, raios e tipografia vêm do design system da MCont.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript
- Tailwind CSS 4, com os tokens da marca em `src/app/globals.css` (`@theme`)
- [Motion](https://motion.dev) para as animações
- Componentes inspirados em Aceternity UI, Motion Primitives e React Bits, reescritos com os tokens da MCont

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Organização

| Caminho | O que tem |
| --- | --- |
| `src/content/site.ts` | Todos os textos, unidades, serviços e depoimentos. Texto entre `[colchetes]` é pendência. |
| `src/components/sections/` | Seções da página inicial (hero, serviços, como começar, equipe…) |
| `src/components/ui/` | Peças reutilizáveis: aurora, text effect, spotlight card, faixa infinita, logo, botão |
| `src/app/globals.css` | Tokens do design system e efeitos (grão, brilho, spotlight) |
| `estilos/` | Protótipos HTML das ideias de estilo e da página inicial |

## Pendências de conteúdo

- Fotos da equipe e das unidades. As fotos de `public/imagens/*.webp` são imagens comerciais geradas por IA (cenas fictícias, lista em `public/imagens/PRONTO-codex.md`); troque por fotos reais quando houver, em `imagens` no `site.ts`
- Números da seção "Por que a MCont" (anos de experiência e empresas atendidas)
- Domínio definitivo: hoje o SEO usa `https://www.mcontcontabil.com.br` (provisório), configurável por `NEXT_PUBLIC_SITE_URL`
- Depoimentos autorizados (destaque "Feedbacks" do Instagram)
- Número do WhatsApp, CNPJ e CRC
- Confirmar endereços (vieram de cadastro público)
- Decidir a fonte de texto: proposta Satoshi (Fontshare). Hoje usa Plus Jakarta Sans.
