# Testes

| Camada | Ferramenta | Cobre |
|---|---|---|
| Unidade | Vitest | `StoryController`, detecção de GPU, níveis de movimento, qualidade adaptativa, conteúdo, registro de ícones |
| Componente | Vitest e Testing Library | Componentes de UI e estados de acessibilidade |
| Conteúdo | Vitest e Zod | Todo MDX contra o schema |
| Ponta a ponta | Playwright | Navegação, capítulos, projetos, contato e teclado |
| Regressão visual | Playwright | Cada capítulo nos níveis `full`, `lite` e `reduced`, em todos os tamanhos de tela |
| Responsividade | Playwright | Sem rolagem horizontal, sem texto cortado e alvos de toque com 44 px |
| Acessibilidade | axe-core | Nenhuma violação séria |
| Desempenho | Lighthouse CI | Metas de [desempenho](performance.md) no perfil móvel e no desktop |

## Tamanhos de tela

| Dispositivo | Viewport | Entrada |
|---|---|---|
| Celular pequeno | 360 × 740 | Toque |
| Celular grande | 430 × 932 | Toque |
| Celular em paisagem | 932 × 430 | Toque |
| Tablet | 820 × 1180 | Toque |
| Notebook | 1366 × 768 | Mouse |
| Full HD | 1920 × 1080 | Mouse |
| QHD | 2560 × 1440 | Mouse |
| Ultralargo | 3440 × 1440 | Mouse |

Mais detalhes em [responsividade](responsive.md).

## Pipeline

```mermaid
flowchart LR
  Lint --> Typecheck --> Unidade --> Build --> E2E & Visual & Axe --> Lighthouse --> Preview
```
