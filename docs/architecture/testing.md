# Testes

| Camada           | Ferramenta               | Cobre                                                                                                       |
| ---------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Unidade          | Vitest                   | `StoryController`, detecção de GPU, níveis de movimento, qualidade adaptativa, conteúdo, registro de ícones |
| Componente       | Vitest e Testing Library | Componentes de UI e estados de acessibilidade                                                               |
| Conteúdo         | Vitest e Zod             | Todo MDX contra o schema                                                                                    |
| Ponta a ponta    | Playwright               | Navegação, capítulos, projetos, contato e teclado                                                           |
| Regressão visual | Playwright               | Cada capítulo nos níveis `full`, `lite` e `reduced` e no tema escuro, em três tamanhos de tela              |
| Responsividade   | Playwright               | Sem rolagem horizontal, sem texto cortado e alvos de toque com 44 px                                        |
| Acessibilidade   | axe-core                 | Nenhuma violação séria                                                                                      |
| Desempenho       | Lighthouse CI            | Metas de [desempenho](performance.md) no perfil móvel e no desktop                                          |

## Onde ficam

| Pasta          | Conteúdo                                     |
| -------------- | -------------------------------------------- |
| `tests/unit`   | Testes de unidade e de componente com Vitest |
| `tests/e2e`    | Testes de ponta a ponta com Playwright       |
| `tests/visual` | Snapshots da regressão visual                |
| `tests`        | `vitest.config.ts` e `playwright.config.ts`  |

O Vitest compila MDX com `@mdx-js/rollup`, e as seções assíncronas são testadas aguardando o componente antes de renderizar.

A regressão visual roda no celular pequeno, no tablet e no Full HD, com o canvas WebGL escondido, porque o grão de papel muda a cada quadro. Depois de uma mudança visual intencional, os snapshots são gerados de novo com `pnpm test:e2e visual --update-snapshots`.

Responsividade e acessibilidade rodam na home e em cada página de projeto, listadas em `tests/e2e/pages.ts`.

Os testes de ponta a ponta rodam com um navegador por vez, o que evita quedas do Chromium em máquinas com muitos navegadores abertos ao mesmo tempo.

## Tamanhos de tela

| Dispositivo         | Viewport    | Entrada |
| ------------------- | ----------- | ------- |
| Celular pequeno     | 360 × 740   | Toque   |
| Celular grande      | 430 × 932   | Toque   |
| Celular em paisagem | 932 × 430   | Toque   |
| Tablet              | 820 × 1180  | Toque   |
| Notebook            | 1366 × 768  | Mouse   |
| Full HD             | 1920 × 1080 | Mouse   |
| QHD                 | 2560 × 1440 | Mouse   |
| Ultralargo          | 3440 × 1440 | Mouse   |

Mais detalhes em [responsividade](responsive.md).

## Pipeline

```mermaid
flowchart LR
  Lint --> Markdown --> Formatação --> Tipos --> Unidade
  Unidade --> E2E[Ponta a ponta, responsividade e axe]
  Unidade --> Lighthouse[Lighthouse no celular e no desktop]
  E2E --> Preview
  Lighthouse --> Preview
```
