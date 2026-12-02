# Dra. Lorena Matos | Estética Avançada

Prévia do site institucional (landing page) desenvolvida pela **Ágave Lab**.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Vercel Analytics

---

## Rodar localmente

Requisito: Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

Para testar a versão de produção:

```bash
npm run build
npm start
```

---

## Publicar na Vercel

1. Suba o projeto para um repositório no GitHub (`git init`, `git add .`, `git commit`, `git push`).
2. Em https://vercel.com, clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Next.js sozinha. Clique em **Deploy**.
4. Depois do primeiro deploy, abra o projeto na Vercel → aba **Analytics** → **Enable**. O componente `<Analytics />` já está no `src/app/layout.tsx`.
5. (Opcional) Em **Settings → Domains**, conecte o domínio próprio e cadastre em **Settings → Environment Variables** a variável `NEXT_PUBLIC_SITE_URL` (ex.: `https://dralorenamatos.com.br`) e faça um novo deploy. Sem ela, o site usa sozinho a URL de produção da Vercel (`VERCEL_PROJECT_PRODUCTION_URL`) no Open Graph, no sitemap, no robots e no link canônico.

> Rodando localmente, o console mostra um 404 para `/_vercel/insights/script.js`. É esperado: esse script só existe na Vercel.

---

## Onde editar cada coisa

| O quê | Arquivo |
| --- | --- |
| WhatsApp, mensagem padrão, Instagram, endereço, mapa, URL do site | `src/config/site.ts` |
| Textos dos procedimentos | `src/content/procedimentos.ts` |
| Perguntas frequentes | `src/content/faq.ts` |
| Depoimentos | `src/content/depoimentos.ts` |
| Cores | `tailwind.config.ts` |
| Fonte dos títulos | `TITLE_FONT` em `src/config/site.ts` |
| Textos de cada seção | `src/components/<Secao>.tsx` |

Todos os links de WhatsApp usam a função `whatsappLink(mensagem)` de `site.ts`, que gera
`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`.

### Trocar imagens

Basta colocar o arquivo com o nome exato abaixo. Enquanto a imagem não existir, o site mostra um
placeholder bege com linha dourada, e o build não quebra.

| Seção | Caminho |
| --- | --- |
| Hero (desktop e tablet, 16:9) | `public/imagens/hero/hero.jpg` (gerada a partir de `_originais/imagens/hero/bg-hero.png`, fora do Git) |
| Hero (celular, vertical) | `public/imagens/hero/hero-mobile.jpg` (recorte de `_originais/imagens/hero/bg-hero.png`) |
| Sobre | `public/imagens/sobre/ftabout.png` (retrato, proporção 4:5) |
| Procedimentos | `public/imagens/procedimentos/harmonizacao-facial.jpg`, `harmonizacao-corporal.jpg`, `perfiloplastia.jpg`, `labios.jpg`, `ultraformer.jpg` |
| Ultraformer MPT | `public/imagens/ultraformer/ultraformer.jpg` |
| Resultados | `public/imagens/resultados/caso-1-antes.jpg`, `caso-1-depois.jpg` (idem para `caso-2` e `caso-3`, proporção 4:5) |
| Depoimentos | `public/imagens/depoimentos/` (reservado; o layout atual é só texto) |
| Compartilhamento (Open Graph) | `public/og.jpg` (1200×630) |
| Logo Lorena Matos | `public/imagens/logo/lm-logo-{taupe,dourado,creme}.png` e `lm-monograma-{taupe,dourado,creme}.png` (recoloridos a partir de `public/imagens/lm-logo.png`) |
| Logo Ágave Lab (rodapé, com link para agavelab.com.br) | `public/imagens/logo/agave-lab-taupe.png` (versão taupe de `public/imagens/logo-agave.png`, sem a linha "Design & Code") |
| Favicon | `src/app/icon.png` e `src/app/apple-icon.png` (monograma taupe sobre creme) |

Dica: use JPG com até ~2400 px no lado maior. O `next/image` gera AVIF/WebP no tamanho certo automaticamente.

**Sobre a hero:** a foto 16:9 ocupa a tela inteira a partir de 1280px, ancorada no topo direito (`object-position: right top`, para a cabeça ficar abaixo do botão do header), com o texto à esquerda sobre a área clara e um gradiente creme leve (60% → transparente). Entre 768px e 1279px a mesma foto aparece no topo (60svh) com o texto abaixo; abaixo de 768px entra o recorte vertical `hero-mobile.jpg`. O navegador baixa só uma das duas (`<picture>` + `getImageProps`). O parallax é só `translateY` de até 40px, sem escala. Os originais pesados que a página não usa (como o `bg-hero.png` de 4,6 MB) ficam em `_originais/`, fora do Git.

---

## Placeholders a substituir

Tudo que está marcado na página como `[PLACEHOLDER: ...]` (em dourado e itálico):

**Fotos**
- [ ] Procedimentos: harmonização facial, harmonização corporal, perfiloplastia, lábios, Ultraformer MPT
- [ ] Ultraformer MPT: foto do equipamento ou da aplicação
- [ ] Resultados: 3 casos de antes e depois, **com autorização por escrito das pacientes**, e o nome do procedimento de cada caso (`src/components/Resultados.tsx`)

**Textos e dados**
- [ ] Formação e registro profissional, abaixo da assinatura (`src/components/Sobre.tsx`)
- [ ] 3 depoimentos reais com nome e procedimento (`src/content/depoimentos.ts`)
- [ ] Dias e horários de atendimento (`src/components/Localizacao.tsx`)

**Confirmar com a cliente**
- [ ] Endereço completo e posição do pino no mapa (`ENDERECO`, `MAPA_EMBED` e `MAPA_LINK` em `site.ts`)
- [ ] Domínio definitivo (`NEXT_PUBLIC_SITE_URL` na Vercel)
- [ ] Textos dos procedimentos e do FAQ (revisão técnica da Dra.)

---

## Notas técnicas

- Componentes de servidor por padrão. `"use client"` só em Header, ComoFunciona, FAQ, WhatsAppFloat e nas peças interativas de `ui/` (Reveal, GoldLine, Parallax, BeforeAfter, MotionProvider).
- Framer Motion com `LazyMotion` (bundle reduzido) e `MotionConfig reducedMotion="user"`. O parallax e a linha desenhada no scroll também respeitam `prefers-reduced-motion`.
- A entrada da hero é feita em CSS, para não atrasar o LCP.
- Tema claro fixo: `color-scheme: light` no `:root` e na meta tag; o site não muda com o modo escuro do sistema.
- Fonte dos títulos: **Belleza** (Google Fonts, OFL), via `TITLE_FONT = "belleza"` em `src/config/site.ts`. Vale para h1, h2, h3 e o logo em texto; tamanhos no mapa `FONTES`. Corpo em **Jost**. A opção `"quesha"` existe só para uso local (ver abaixo).
- Ornamentos de fundo: `src/components/ornaments/` (desenhos em `paths.ts`; FaceProfile, Botanical, OrganicCurves, ArcCircle, DotGrid e Monogram). Traço de 1px que se desenha uma vez ao entrar na tela, parallax de até 30px, tudo desligado com movimento reduzido. Cor e opacidade vão no `className` de cada uso. Divisores entre seções: `src/components/ui/SectionDivider.tsx`, usados em `src/app/page.tsx`.
- Destaque: a última palavra (ou duas) de cada h1/h2 sai em **Corinthia** dourada via `<Accent>` (`src/components/ui/Accent.tsx`). No máximo um por título; nunca em h3, cards, botões, FAQ ou texto corrido.
- Título da hero (fixo, em `src/components/Hero.tsx`): "Realçar o que já é seu, do jeito mais natural."
- Belleza: minúsculas 0,45 e maiúsculas 0,66 do corpo. h1 de 40px (celular) a 72px (1920px), entrelinha 1,0 e -0,02em; h2 de 30 a 44px, entrelinha 1,05 e -0,015em; h3 de 22 a 24px. O destaque em Corinthia (minúsculas 0,26) sai a 1,55x no h1 e 1,6x nos h2, para as minúsculas das duas ficarem com altura parecida.

### Fonte Quesha (uso local)

A Quesha (NimaVisual, "All rights reserved", vendida na Creative Market) não tem licença comercial identificada, então o arquivo fica fora do Git (`/src/fonts/Quesha*` no `.gitignore`) e não é usada no site publicado. Para testar localmente:

1. Coloque o arquivo em `src/fonts/Quesha-gndR.ttf`.
2. Em `src/app/layout.tsx`, importe `localFont from "next/font/local"` e crie a fonte:
   ```ts
   const quesha = localFont({
     src: "../fonts/Quesha-gndR.ttf",
     variable: "--font-quesha",
     weight: "400",
     style: "normal",
     display: "swap",
     declarations: [
       { prop: "ascent-override", value: "70%" },
       { prop: "descent-override", value: "22%" },
       { prop: "line-gap-override", value: "0%" },
     ],
   });
   ```
3. Acrescente `${quesha.variable}` no `className` do `<html>`.
4. Troque `TITLE_FONT` para `"quesha"`.

Não faça commit dessas mudanças: sem o arquivo, o build quebra em outra máquina e na Vercel. Para publicar com a Quesha, compre a licença de webfont e só então tire a linha do `.gitignore`.
- O tom secundário de texto foi ajustado de `#7A6B5D` para `#6B5C4F`, para atingir contraste AA sobre os fundos bege e cinza.
- Dados estruturados (JSON-LD) de negócio local e FAQ em `src/app/page.tsx`.
- Lighthouse (build de produção, local): mobile 94 / 100 / 96 / 100 e desktop 100 / 100 / 96 / 100. O único ponto perdido em Best Practices é o 404 do Analytics, que só acontece fora da Vercel.
