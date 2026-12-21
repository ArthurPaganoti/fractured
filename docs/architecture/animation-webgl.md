# Animação e WebGL

## Rolagem

Lenis faz a rolagem suave e alimenta o ScrollTrigger. O ScrollTrigger grava progresso e capítulo atual no store. Veja o [fluxo de dados](diagrams/data-flow.md).

## Carregamento

GSAP, ScrollTrigger e Lenis só são baixados na primeira interação do visitante: rolagem, toque, clique ou tecla. Até lá a página fica estática e o JavaScript inicial não muda. Lenis só entra no nível `full`.

## Animações do DOM

Presets reutilizáveis em `src/animation`, aplicados pelo `MotionProvider` aos elementos marcados com `data-animate`:

| Preset       | Marca                  | Uso                           |
| ------------ | ---------------------- | ----------------------------- |
| `revealText` | `data-animate="text"`  | Entrada de títulos e legendas |
| `panelIn`    | `data-animate="panel"` | Entrada de quadros            |
| `inkWipe`    | Etapa 6                | Transição entre capítulos     |

Elementos que já estão na tela quando as animações carregam não são escondidos, para não piorar LCP nem CLS. A intensidade muda com o nível: `full` usa deslocamento e leve rotação, `lite` só um deslocamento curto e `reduced` só um fade curto.

## Capítulos

A história fica em `src/features/story`. Cada capítulo vem de um MDX em `src/content/chapters` e tem uma cena desenhada em SVG, com camadas `back`, `middle` e `front` e peças marcadas com `data-piece`.

| Nível             | Comportamento                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `full`            | Capítulo preso na tela; título letra por letra, peças, parallax por camada, legendas uma a uma e tinta entre capítulos |
| `full` sem altura | Se algum capítulo não cabe na altura da tela, como no celular em paisagem, a história usa o comportamento do `lite`    |
| `lite`            | Sem prender; título, peças e legendas entram uma vez ao aparecer                                                       |
| `reduced`         | Só um fade curto                                                                                                       |
| `static`          | Texto e cenas visíveis                                                                                                 |

O `StoryController` registra os capítulos, guarda o capítulo atual no store para o anúncio com `aria-live` e comanda a dissolução em tinta: ela cobre a tela no fim de um capítulo e some até o próximo ficar preso.

## WebGL

| Peça           | Papel                                                              |
| -------------- | ------------------------------------------------------------------ |
| `SceneLoader`  | Baixa a cena na primeira interação, quando o navegador fica ocioso |
| `Scene`        | Canvas único fixo atrás do conteúdo                                |
| `RenderLoop`   | Desenha pelo ticker do GSAP, só quando a rolagem ou a cena muda    |
| `SceneManager` | Troca de efeito e atualização de uniforms                          |
| `PaperGrain`   | Grão e fibras de papel que acompanham a rolagem                    |
| `InkDissolve`  | Transição em tinta, controlada pelo uniform `dissolveProgress`     |
| `FrameMonitor` | Média dos últimos 60 quadros para subir ou baixar a qualidade      |

O WebGL só existe no nível `full`. Se a qualidade cair até desligar a cena, o site passa para o nível `lite`. Veja [acessibilidade e movimento](accessibility-motion.md) e [renderização eficiente](rendering.md).
