# 0002. Canvas WebGL único

## Contexto

A história tem vários capítulos com textura de papel e transição em tinta. Vários contextos WebGL gastariam memória e GPU e duplicariam o loop de desenho.

## Decisão

Um só canvas fixo atrás do conteúdo, criado por `Scene` com `@react-three/fiber`. Os capítulos pedem efeitos e a cena reage pelo store.

| Peça           | Papel                                                         |
| -------------- | ------------------------------------------------------------- |
| `Scene`        | Canvas fixo com `aria-hidden` e `pointer-events-none`         |
| `SceneManager` | Troca de efeito e atualização de uniforms no `scene-store`    |
| `PaperGrain`   | Grão e fibras de papel que acompanham a rolagem               |
| `InkDissolve`  | Transição em tinta controlada pelo uniform `dissolveProgress` |
| `scene-store`  | Efeito atual, uniforms e nível de renderização                |

## Alternativas

| Alternativa             | Por que não                                                 |
| ----------------------- | ----------------------------------------------------------- |
| Um canvas por capítulo  | Vários contextos WebGL, mais memória e loops concorrentes   |
| Efeitos só em CSS e SVG | Sem grão de papel animado nem dissolução por shader         |
| Three.js sem React      | Estado e ciclo de vida fora do modelo de componentes do app |

## Consequências

- DOM e WebGL leem o mesmo progresso do `motion-store`.
- A cena é decorativa: sem ela o conteúdo continua completo.
- Todo efeito novo entra como componente dentro do mesmo canvas.

## Status

Aceita
