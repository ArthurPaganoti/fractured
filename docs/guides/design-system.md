# Design system

Os tokens ficam em `src/styles/globals.css`, no bloco `@theme`, e viram classes do Tailwind.

## Cores

| Token       | Claro     | Escuro    | Uso                                 |
| ----------- | --------- | --------- | ----------------------------------- |
| `paper`     | `#f2f2f0` | `#161513` | Fundo de papel                      |
| `ink`       | `#121212` | `#ecebe6` | Texto, traços e bordas              |
| `blood`     | `#8b1e1e` | `#8b1e1e` | Quadros de destaque                 |
| `crimson`   | `#c0221e` | `#c0221e` | Acentos, legendas e foco            |
| `ochre`     | `#b5832a` | `#b5832a` | Detalhes de papel envelhecido       |
| `on-accent` | `#f2f2f0` | `#f2f2f0` | Texto sobre `crimson` e `blood`     |
| `dissolve`  | `#121212` | `#8b1e1e` | Cor da tinta que cobre os capítulos |

## Fontes

| Token     | Fonte   | Uso                            |
| --------- | ------- | ------------------------------ |
| `display` | Federo  | Títulos e nomes de capítulo    |
| `sans`    | Archivo | Texto corrido, legendas e menu |

As duas são carregadas com `next/font`, sem requisição externa em produção.

## Tipografia fluida

| Token     | Mínimo | Máximo |
| --------- | ------ | ------ |
| `caption` | 12 px  | 14 px  |
| `body`    | 16 px  | 18 px  |
| `lead`    | 18 px  | 24 px  |
| `heading` | 28 px  | 56 px  |
| `display` | 48 px  | 144 px |

O token `chapter` limita o título do capítulo à largura da coluna. O token `panel-title` usa `cqi` e a maior palavra do título, definida pelo `PanelTitle`, para caber no quadro em qualquer tela.

## Espaçamento e largura

| Token     | Valor       | Uso                       |
| --------- | ----------- | ------------------------- |
| `gutter`  | 16 a 48 px  | Margens e respiro interno |
| `section` | 64 a 160 px | Distância entre seções    |
| `reading` | 42 rem      | Largura máxima de texto   |
| `page`    | 100 rem     | Largura máxima da página  |

## Sombras e movimento

| Token                         | Valor                        | Uso                         |
| ----------------------------- | ---------------------------- | --------------------------- |
| `shadow-panel`                | 6 px sólida em nanquim       | Quadros                     |
| `shadow-caption`              | 4 px sólida em nanquim       | Legendas e menu             |
| `default-transition-duration` | 160 ms                       | Transições de interface     |
| `default-transition-timing`   | `cubic-bezier(0.2, 0, 0, 1)` | Curva padrão das transições |

Transições somem com `prefers-reduced-motion`.

## Áreas seguras

A utilidade `safe-gutter` aplica o espaçamento `gutter` ou a área segura do aparelho, o que for maior.

## Componentes

| Componente               | Papel                                            |
| ------------------------ | ------------------------------------------------ |
| `Panel`                  | Quadro de HQ com borda grossa e sombra sólida    |
| `Caption`                | Legenda de narração em caixa alta                |
| `Navigation`             | Menu com alvos de toque de no mínimo 44 px       |
| `Panel` com `@container` | Filhos se ajustam à largura do quadro            |
| `PanelTitle`             | Título principal dimensionado pela maior palavra |
| `SectionHeading`         | Legenda e título de cada seção                   |
| `StackList`              | Lista de tecnologias com ícone                   |
| `Icon`                   | Ícone da [biblioteca](../architecture/icons.md)  |

As faixas de tela estão em [responsividade](../architecture/responsive.md).
