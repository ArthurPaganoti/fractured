# Fluxo de dados

```mermaid
flowchart LR
  L[Lenis] --> ST[ScrollTrigger]
  ST --> S[(Store)]
  M[MotionManager] --> S
  S --> D[GSAP]
  S --> W[SceneManager]
  W --> U[Uniforms]
```
