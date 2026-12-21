# 0003. Lenis com GSAP para rolagem

## Contexto

A história é guiada pela rolagem: capítulos presos na tela, parallax por camada e tinta entre capítulos. A rolagem precisa ser a única fonte da verdade para DOM e WebGL, sem pesar no carregamento inicial.

## Decisão

GSAP e ScrollTrigger animam o DOM; Lenis faz a rolagem suave no nível `full`. Tudo é baixado na primeira interação do visitante.

| Regra              | Como funciona                                                                           |
| ------------------ | --------------------------------------------------------------------------------------- |
| Carregamento       | `waitForInteraction` espera `scroll`, `wheel`, `touchstart`, `pointerdown` ou `keydown` |
| Lenis só no `full` | Nos outros níveis a rolagem é a nativa                                                  |
| Um loop só         | Lenis criado com `autoRaf: false` e avançado pelo `gsap.ticker`                         |
| Sincronia          | O evento `scroll` do Lenis chama `ScrollTrigger.update`                                 |
| Progresso no store | Um `ScrollTrigger` de `0` a `max` grava o progresso no `motion-store`                   |
| Presets            | `MotionProvider` aplica presets aos elementos com `data-animate`                        |

## Alternativas

| Alternativa                                   | Por que não                                      |
| --------------------------------------------- | ------------------------------------------------ |
| Rolagem nativa com CSS scroll-driven          | Sem controle fino de capítulos presos e da tinta |
| Carregar GSAP e Lenis no início               | Aumenta o JavaScript inicial e piora LCP e INP   |
| Lenis com seu próprio `requestAnimationFrame` | Dois loops concorrentes com o canvas             |

## Consequências

- Até a primeira interação a página fica estática.
- Elementos já visíveis quando as animações carregam não são escondidos, para não piorar LCP nem CLS.
- Canvas, GSAP e Lenis compartilham o mesmo `gsap.ticker`.

## Status

Aceita
