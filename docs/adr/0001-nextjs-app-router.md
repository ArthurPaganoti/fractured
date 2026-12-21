# 0001. Next.js com App Router

## Contexto

O portfólio precisa abrir rápido, ser legível sem JavaScript e ter páginas de projeto geradas a partir de arquivos MDX. Código de cliente deve ficar restrito à animação, ao canvas e aos botões de preferência.

## Decisão

Usar Next.js 16 com App Router e Server Components por padrão.

| Peça                 | Uso no projeto                                                    |
| -------------------- | ----------------------------------------------------------------- |
| `src/app/layout.tsx` | Layout raiz, fontes com `next/font` e script de tema no `head`    |
| `projects/[slug]`    | Páginas de projeto geradas com `generateStaticParams`             |
| `cacheComponents`    | Ativo em `next.config.ts`; a listagem de conteúdo usa `use cache` |
| `"use client"`       | Só em `MotionProvider`, `SceneLoader`, `Scene` e botões da UI     |
| `@next/mdx`          | Importa os arquivos de `src/content` como módulos                 |

## Alternativas

| Alternativa                | Por que não                                                            |
| -------------------------- | ---------------------------------------------------------------------- |
| Next.js com Pages Router   | Sem Server Components; mais JavaScript enviado ao cliente              |
| SPA com React e Vite       | Conteúdo depende de JavaScript, contra a melhoria progressiva          |
| Gerador estático sem React | Exigiria outra camada para integrar React Three Fiber e os componentes |

## Consequências

- Todas as páginas saem estáticas no build.
- O conteúdo funciona sem JavaScript, como pede o nível `static`.
- Cada componente de cliente precisa ser marcado e mantido pequeno para respeitar a meta de JavaScript inicial.

## Status

Aceita
