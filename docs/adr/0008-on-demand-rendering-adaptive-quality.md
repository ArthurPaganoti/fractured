# 0008. Renderização sob demanda e qualidade adaptativa

## Contexto

O WebGL não pode aquecer o aparelho, gastar bateria à toa nem travar a rolagem. A capacidade da GPU varia muito entre dispositivos.

## Decisão

O canvas só desenha quando algo muda, e a resolução se ajusta à taxa de quadros medida.

| Regra           | Como funciona                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------- |
| Carregamento    | `SceneLoader` baixa a cena após a primeira interação e o navegador ocioso, só no nível `full` |
| Sob demanda     | `Canvas` com `frameloop="never"`; o `RenderLoop` chama `advance` pelo `gsap.ticker`           |
| Quadro pendente | Só desenha quando o `motion-store`, o `scene-store` ou o tamanho mudam                        |
| Aba escondida   | Com `document.hidden`, nenhum quadro é desenhado                                              |
| Medição         | `FrameMonitor` faz a média de 60 quadros e só decide após 2 s fora da meta                    |
| Meta            | 60 FPS no desktop e 30 FPS em toque                                                           |
| Níveis          | `high`, `medium`, `low` e `off`, com escala de 1, 0,75, 0,5 e 0                               |
| Densidade       | Limitada a 2 no desktop e 1,5 em toque                                                        |
| Desligamento    | Em `off` a cena some e o nível detectado vira `lite`                                          |

## Alternativas

| Alternativa          | Por que não                                         |
| -------------------- | --------------------------------------------------- |
| `frameloop="always"` | Desenha 60 vezes por segundo mesmo parado           |
| `frameloop="demand"` | Loop próprio do React Three Fiber, separado do GSAP |
| Qualidade fixa       | Trava aparelhos fracos ou desperdiça os fortes      |

## Consequências

- Página parada não consome GPU.
- A qualidade sobe de novo quando a média fica abaixo de 80% da meta por 2 s, mas nunca volta de `off`.
- Quadros com mais de 100 ms são ignorados como interrupção.

## Status

Aceita
