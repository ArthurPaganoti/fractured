# Sequência de inicialização

```mermaid
sequenceDiagram
  participant B as Navegador
  participant N as Next.js
  participant M as MotionManager
  participant S as Store
  participant W as SceneManager
  B->>N: GET /
  N-->>B: HTML renderizado
  B->>M: detect()
  M->>S: setQuality()
  alt full
    S->>W: carregar WebGL
    W-->>B: canvas pronto
  else lite ou reduced
    S-->>B: imagens estáticas
  end
  B->>S: progresso da rolagem
```
