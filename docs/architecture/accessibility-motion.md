# Acessibilidade e movimento

## Níveis de qualidade

| Nível     | Quando                                                                                | Resultado                                         |
| --------- | ------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `full`    | GPU boa e sem preferência por menos movimento                                         | WebGL, shaders, rolagem suave e som opcional      |
| `lite`    | GPU fraca, celular modesto, bateria baixa, economia de dados ou queda contínua de FPS | Sem WebGL, imagens estáticas e animações leves    |
| `reduced` | `prefers-reduced-motion` ou botão do site                                             | Sem rolagem suave e sem parallax, só fades curtos |
| `static`  | Sem JavaScript                                                                        | HTML legível e navegável                          |

O `MotionManager` detecta o nível ao iniciar e grava no store. O botão "Menos movimento" troca o nível a qualquer momento, e a escolha fica salva no navegador. Quando o sistema pede menos movimento, o botão já começa marcado, e desmarcá-lo libera o nível `lite`.

Quando o `FrameMonitor` desliga a cena por queda contínua de FPS, o nível detectado vira `lite`.

## Tema

O site segue o tema claro ou escuro do sistema, mesmo sem JavaScript. O botão com o sol e a lua, no topo à direita, troca o tema; a escolha fica salva no navegador e é aplicada antes da primeira pintura, sem piscar. No tema escuro, papel e nanquim trocam de lugar, a tinta entre capítulos fica vermelha e, com menos movimento, o ícone troca sem animação.

## Regras

- Botão visível de menos movimento.
- Som desligado por padrão.
- Navegação completa por teclado e foco visível.
- Legendas da história anunciadas com `aria-live`.
- Contraste mínimo AA sobre ilustrações.
- Alvos de toque com no mínimo 44 px.
- Zoom do navegador até 200% sem quebrar o layout.
