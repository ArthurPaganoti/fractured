# Responsividade

A interface é projetada primeiro para o celular e cresce até monitores ultralargos.

## Faixas de tela

| Faixa | Largura         | Exemplos              |
| ----- | --------------- | --------------------- |
| `xs`  | até 479 px      | Celulares pequenos    |
| `sm`  | 480 a 767 px    | Celulares grandes     |
| `md`  | 768 a 1023 px   | Tablets               |
| `lg`  | 1024 a 1439 px  | Notebooks             |
| `xl`  | 1440 a 1919 px  | Monitores Full HD     |
| `2xl` | 1920 a 2559 px  | Monitores grandes     |
| `3xl` | 2560 px ou mais | QHD, 4K e ultralargos |

## Regras de layout

| Tema           | Regra                                                                       |
| -------------- | --------------------------------------------------------------------------- |
| Tipografia     | Tamanhos fluidos com `clamp()`, sem saltos entre faixas                     |
| Espaçamento    | Escala fluida definida nos tokens                                           |
| Componentes    | Container queries para quadros e legendas se adaptarem ao espaço disponível |
| Largura máxima | Conteúdo de texto limitado; ilustrações e canvas ocupam a tela toda         |
| Ultralargos    | Cenas centralizadas com bordas de papel nas laterais                        |
| Altura da tela | Unidades `svh`, `lvh` e `dvh` no lugar de `vh`                              |
| Áreas seguras  | `env(safe-area-inset-*)` para entalhes e barras do sistema                  |
| Orientação     | Cenas com composição para retrato e para paisagem                           |
| Imagens        | `next/image` com `srcset` e tamanhos por faixa                              |

## Entrada

| Dispositivo | Comportamento                                                                    |
| ----------- | -------------------------------------------------------------------------------- |
| Mouse       | Cursor personalizado e efeitos de hover, só com `pointer: fine` e `hover: hover` |
| Toque       | Sem cursor personalizado; ações com toque e alvos de no mínimo 44 px             |
| Teclado     | Mesmo fluxo da rolagem com setas, espaço e Tab                                   |

## WebGL por dispositivo

| Ajuste              | Regra                                                                            |
| ------------------- | -------------------------------------------------------------------------------- |
| Densidade de pixels | Limitada a 2 no desktop e 1,5 no celular                                         |
| Redimensionamento   | Canvas reajustado ao mudar tamanho ou orientação                                 |
| Celular fraco       | Cai para o nível `lite` de [acessibilidade e movimento](accessibility-motion.md) |

## Testes

Os tamanhos testados estão em [testes](testing.md).
