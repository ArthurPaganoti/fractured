# 0005. Níveis de movimento

## Contexto

O site combina WebGL, rolagem suave e animações. Nem todo visitante quer ou pode receber isso: há quem prefira menos movimento, aparelhos modestos, bateria baixa, economia de dados e navegadores sem JavaScript.

## Decisão

Quatro níveis. O `MotionManager` detecta o nível ao iniciar e grava no `motion-store`; a escolha do visitante prevalece sobre a detecção.

| Nível     | Quando                                                                                                              | Resultado                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `full`    | Sem preferência por menos movimento e aparelho capaz                                                                | WebGL, Lenis e animações completas                |
| `lite`    | Menos de 4 GB de memória ou 4 núcleos, `Save-Data`, bateria abaixo de 20% fora da tomada, ou cena desligada por FPS | Sem WebGL e animações leves                       |
| `reduced` | `prefers-reduced-motion` ou botão "Menos movimento"                                                                 | Sem rolagem suave e sem parallax, só fades curtos |
| `static`  | Sem JavaScript                                                                                                      | HTML legível e navegável                          |

## Alternativas

| Alternativa                           | Por que não                                                 |
| ------------------------------------- | ----------------------------------------------------------- |
| Só respeitar `prefers-reduced-motion` | Ignora aparelhos fracos, bateria e dados                    |
| Tudo ou nada                          | Aparelhos modestos perderiam todas as animações             |
| Sem botão no site                     | O visitante não poderia mudar de ideia sem mexer no sistema |

## Consequências

- A escolha fica salva em `localStorage` na chave `fractured-motion`.
- O nível vai para `data-motion` no `html`, e os presets mudam de intensidade por nível.
- Quando o sistema pede menos movimento, desmarcar o botão libera o nível `lite`.

## Status

Aceita
