# 0007. Celular primeiro com tipografia fluida

## Contexto

O site precisa funcionar de celulares pequenos a monitores ultralargos, em retrato e paisagem, com toque, mouse e teclado.

## Decisão

Estilos escritos primeiro para o celular, com faixas próprias e tokens fluidos no `@theme` de `src/styles/globals.css`.

| Tema          | Regra no código                                                            |
| ------------- | -------------------------------------------------------------------------- |
| Faixas        | `sm` 30rem, `md` 48rem, `lg` 64rem, `xl` 90rem, `2xl` 120rem, `3xl` 160rem |
| Tipografia    | `--text-caption` a `--text-display` com `clamp()`                          |
| Títulos       | `--text-panel-title` e `--text-chapter` usam `cqi` do container            |
| Espaçamento   | `--spacing-gutter` e `--spacing-section` com `clamp()`                     |
| Largura       | `--container-reading` 42rem e `--container-page` 100rem                    |
| Áreas seguras | Utilitário `safe-gutter` com `env(safe-area-inset-*)`                      |
| Altura        | `min-h-dvh` no `body`                                                      |

## Alternativas

| Alternativa              | Por que não                                         |
| ------------------------ | --------------------------------------------------- |
| Desktop primeiro         | Celular vira adaptação e herda peso desnecessário   |
| Tamanhos fixos por faixa | Saltos visíveis entre faixas                        |
| Só media queries         | Quadros e legendas não se adaptam ao próprio espaço |

## Consequências

- Texto cresce sem saltos entre faixas.
- `viewportFit: "cover"` exige respeitar as áreas seguras.
- Toda nova medida de tipografia ou espaço entra como token.

## Status

Aceita
