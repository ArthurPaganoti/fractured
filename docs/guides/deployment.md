# Deploy

O site é publicado na Vercel, ligada ao repositório no GitHub, no domínio `arthurpaganoti.dev.br`, registrado no Registro.br.

## Fluxo

| Evento         | Resultado                                     |
| -------------- | --------------------------------------------- |
| Push na `main` | Deploy de produção em `arthurpaganoti.dev.br` |
| Pull request   | Deploy de prévia com endereço próprio         |

A Vercel reconhece o Next.js e roda `pnpm install` e `pnpm build` sem configuração extra.

## Domínio

| Registro | Nome  | Valor                  |
| -------- | ----- | ---------------------- |
| `A`      | `@`   | `76.76.21.21`          |
| `CNAME`  | `www` | `cname.vercel-dns.com` |

Os registros ficam na zona DNS do Registro.br. Se a Vercel mostrar outros valores em Settings, Domains, valem os da Vercel. O HTTPS é emitido pela Vercel.

## SEO

| Arquivo                       | Gera                                           |
| ----------------------------- | ---------------------------------------------- |
| `src/lib/site.ts`             | O endereço do site, usado em todos os outros   |
| `src/app/layout.tsx`          | `metadataBase`, endereço canônico e Open Graph |
| `src/app/robots.ts`           | `/robots.txt`                                  |
| `src/app/sitemap.ts`          | `/sitemap.xml`, com a home e cada projeto      |
| `src/app/opengraph-image.tsx` | A imagem da prévia do link no LinkedIn e afins |
