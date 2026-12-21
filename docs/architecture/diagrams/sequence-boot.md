# Sequência de inicialização

Do primeiro acesso ao canvas pronto e à queda de nível quando faltam quadros.

```mermaid
sequenceDiagram
  participant B as Navegador
  participant N as Next.js
  participant TT as ThemeToggle
  participant TM as ThemeManager
  participant MP as MotionProvider
  participant MM as MotionManager
  participant MS as motion-store
  participant SL as SceneLoader
  participant RL as RenderLoop
  participant FM as FrameMonitor
  participant SS as scene-store
  B->>N: GET /
  N-->>B: HTML estático com themeScript no head
  B->>B: themeScript aplica data-theme salvo antes da pintura
  B->>TT: hidratação
  TT->>TM: detect() e followSystem()
  TM->>TM: setTheme no theme-store
  B->>MP: hidratação
  MP->>MM: detect()
  MM->>MS: setChosenQuality() e setDetectedQuality()
  MS-->>MP: quality
  MP->>B: data-motion no html
  MP->>B: waitForInteraction()
  B-->>MP: scroll, wheel, touchstart, pointerdown ou keydown
  MP->>MP: import gsap e gsap/ScrollTrigger, lenis só em full
  MP->>MP: presets, mountStory() e ScrollTrigger de progresso
  alt quality full e renderLevel diferente de off
    SL->>B: waitForInteraction() e waitForIdle()
    SL->>SL: import Scene
    SL->>RL: Canvas com frameloop never
    RL->>RL: renderer.compile() pré-compila os shaders
    loop gsap.ticker com quadro pendente
      RL->>FM: record(duration)
      FM-->>RL: lower, raise ou keep
      RL->>SS: setRenderLevel()
    end
    opt renderLevel chega a off
      RL->>MS: setDetectedQuality(lite)
      SL-->>B: desmonta o canvas
    end
  else lite ou reduced
    SL-->>B: sem canvas
  end
```
