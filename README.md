# erikacysne_arquiteta

Site da arquiteta Erika Cysne (@erikacysne_arquiteta). Next.js (App Router), React, TypeScript, CSS Modules e Framer Motion.

## Como rodar

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # serve o build
npm run typecheck
```

## Como adicionar um projeto

1. Coloque as fotos (JPG ou PNG, de preferência com 1600 px de largura ou mais) em `assets/originals/`, com nomes sem espaço ou acento, ex.: `cobertura1.jpg`.
2. Gere os WebP responsivos: `npm run images` (saída em `public/images/`).
3. Adicione um item em `src/content/projects.ts`:

```ts
{
  slug: "cobertura-aldeota",          // vira /projetos/cobertura-aldeota
  title: "Cobertura Aldeota",
  category: "interiores",             // interiores | residencial | condominial | comercial
  images: [                           // a primeira é a capa
    { src: "cobertura1", alt: "Sala da cobertura", width: 1600, height: 900 },
  ],
},
```

`width` e `height` são as medidas do arquivo original. A grade, o filtro e a página do projeto são criados sozinhos.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| WhatsApp, telefone, e-mail, Instagram, menu | `src/content/site.ts` |
| Textos da página inicial | `src/content/home.ts` |
| Depoimentos | `src/content/testimonials.ts` |
| Projetos | `src/content/projects.ts` |
| Botões e rótulos | `src/content/ui.ts` |
| Cores | `src/app/globals.css` |

## Estrutura

```
assets/originals/   fotos originais
public/images/      WebP gerados (não editar à mão)
scripts/            conversão das imagens (sharp)
src/app/            rotas: /, /projetos, /projetos/[slug]
src/components/     layout, home, projects, ui
src/content/        textos e dados
src/fonts/          Cormorant Garamond e Jost locais
src/lib/            fontes e loader de imagens
```
