# Fluxo de dados

Da rolagem até os uniforms do WebGL e do tema até as cores dos efeitos.

```mermaid
flowchart LR
  Scroll([Rolagem]) -->|só em full| Lenis
  Scroll -->|lite e reduced| ST[ScrollTrigger]
  Ticker[gsap.ticker] -->|lenis.raf| Lenis
  Lenis -->|scroll| ST
  ST -->|scrub e once| TL[Timelines GSAP de presets e chapter-timelines]
  ST -->|onUpdate progress| SC[StoryController]
  ST -->|setProgress| MS[(motion-store)]
  SC -->|setChapterId| MS
  SC -->|setEffect e setUniform| SM[SceneManager]
  SM --> SS[(scene-store)]
  MS -->|chapterId| SA[StoryAnnouncer]
  MS -->|progress| PG[PaperGrain]
  SS -->|effect e dissolveProgress| ID[InkDissolve]
  MS -->|subscribe| RL[RenderLoop]
  SS -->|subscribe| RL
  Ticker -->|advance| RL
  RL -->|useFrame| PG
  RL -->|useFrame| ID
  PG --> U[Uniforms]
  ID --> U
  TM[ThemeManager] -->|data-theme no html| CSS[Variáveis CSS --color-ink e --color-dissolve]
  TM -->|setTheme| TS[(theme-store)]
  TS -->|theme| PG
  TS -->|theme| ID
  CSS -->|readInkColor e readDissolveColor| U
```
