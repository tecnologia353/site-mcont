# Tarefa do Codex: imagens comerciais do site da MCont

Você está no projeto do site da **MCONT Assessoria Contábil** (São José do Rio Preto e Jaci, SP).
Leia `README.md`, `src/content/site.ts` e `src/app/globals.css` para entender a marca.
Quem coordena é o Claude Code (Terminal 1), que vai encaixar as imagens no código.

## Regra de ouro

**Só crie arquivos em `public/imagens/`.** Não edite nenhum arquivo de `src/` nem configs: o Claude e o
Antigravity estão mexendo no código ao mesmo tempo.

## Direção visual

Use como referência o padrão de fotos de sites grandes de contabilidade e serviços financeiros
(ex.: Contabilizei, Agilize, Conube, Deloitte, PwC Brasil, Omie, Conta Azul): fotos comerciais,
gente real, luz natural, ambientes de escritório modernos e de pequenas empresas brasileiras.
Pegue a **linguagem** dessas referências, sem copiar fotos, marcas ou composições específicas.

- Fotográfico e realista, nunca ilustração ou 3D.
- Pessoas brasileiras de aparência diversa (idade, tom de pele, gênero), roupas de trabalho casuais ou sociais leves.
- Paleta puxando para a marca: azul-marinho `#003064`, azul `#0080c8`, toques de dourado `#f4d09a`, branco e cinza claro.
- Luz natural, clima de confiança e proximidade ("perto de você"), nada de banco de imagens forçado (sem joinha, sem aperto de mão ensaiado).
- **Sem texto, logos, marcas, telas com nomes legíveis ou documentos com dados legíveis** dentro da imagem.
- Mãos e rostos corretos: descarte gerações com dedos ou rostos deformados.

## Imagens (nome exato, formato .webp ou .jpg, ~85% de qualidade, até ~350 KB cada)

| Arquivo | Proporção / tamanho | Onde entra | O que mostrar |
|---|---|---|---|
| `public/imagens/vitrine-escritorio.webp` | 16:9, 1920×1080 | Moldura de vidro abaixo do título da hero (fundo escuro, cards brancos por cima no canto inferior esquerdo) | Escritório de contabilidade moderno e iluminado, equipe de 3–4 pessoas conversando com um cliente numa mesa. Deixe o terço inferior esquerdo mais "calmo" (cards ficam ali). |
| `public/imagens/atendimento-contador.webp` | 4:5, 1200×1500 | Seção "Por que a MCont" | Contadora ou contador atendendo um pequeno empresário, notebook com gráficos genéricos (sem texto legível), café na mesa, olhar de confiança. |
| `public/imagens/caso-abrir-empresa.webp` | 4:3, 1200×900 | Aba "Quero abrir uma empresa" | Empreendedora abrindo o próprio negócio (loja, café ou ateliê), virando a placa ou arrumando a vitrine. |
| `public/imagens/caso-trocar-contador.webp` | 4:3, 1200×900 | Aba "Quero trocar de contador" | Empresário e contador revisando pastas e relatórios juntos num escritório, clima de organização. |
| `public/imagens/caso-mei.webp` | 4:3, 1200×900 | Aba "Sou MEI" (inclui MEI Caminhoneiro) | Caminhoneiro brasileiro ao lado do caminhão, olhando o celular sorrindo, fim de tarde. |
| `public/imagens/conteudo-escala-6x1.webp` | 16:10, 1600×1000 | Capa do conteúdo "Escala 6x1" (texto branco por cima) | Equipe de loja ou comércio no turno de trabalho. Imagem mais escura/azulada para o texto branco ler bem. |
| `public/imagens/conteudo-mei-dividas.webp` | 16:10, 1600×1000 | Capa "É MEI e tem dívidas?" (texto branco por cima) | Pessoa autônoma na mesa da cozinha com contas e celular, expressão pensativa. Tom escuro/azulado. |
| `public/imagens/conteudo-evento.webp` | 16:10, 1600×1000 | Capa "A Arte de Fazer Negócios" (lançamento de livro, texto branco por cima) | Auditório ou evento de negócios com plateia de empresários, palco iluminado. Tom escuro/azulado. |

## Como gerar

Use a sua ferramenta de geração de imagens. Se não tiver geração de imagens disponível, **não baixe fotos
de outros sites**: use só bancos com licença livre para uso comercial (Unsplash ou Pexels), e registre
autor + link de cada foto em `public/imagens/CREDITOS.md`.

## Quando terminar

Crie `public/imagens/PRONTO-codex.md` listando cada arquivo gerado, o tamanho em KB e uma frase do que
mostra (e o que ficou de fora, se algo falhou). O Claude vai ler esse arquivo para encaixar as imagens.
