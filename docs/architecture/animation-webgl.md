# Animação e WebGL

## Rolagem

Lenis faz a rolagem suave e alimenta o ScrollTrigger. O ScrollTrigger grava progresso e capítulo atual no store. Veja o [fluxo de dados](diagrams/data-flow.md).

## Animações do DOM

Presets reutilizáveis em `src/animation`:

| Preset       | Uso                           |
| ------------ | ----------------------------- |
| `revealText` | Entrada de títulos e legendas |
| `panelIn`    | Entrada de quadros            |
| `inkWipe`    | Transição entre capítulos     |

## Capítulos

Cada capítulo declara seu intervalo de rolagem, sua timeline e o efeito WebGL desejado. O `StoryController` registra os capítulos e decide qual está ativo.

## WebGL

| Peça           | Papel                                     |
| -------------- | ----------------------------------------- |
| `Scene`        | Canvas único global                       |
| `SceneManager` | Troca de efeito e atualização de uniforms |
| `PaperGrain`   | Textura de papel                          |
| `InkDissolve`  | Transição em tinta                        |

O WebGL é carregado sob demanda e só no nível `full`. Veja [acessibilidade e movimento](accessibility-motion.md) e [renderização eficiente](rendering.md).
