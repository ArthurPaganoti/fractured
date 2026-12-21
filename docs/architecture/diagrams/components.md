# Componentes

```mermaid
flowchart TB
  Layout[Layout] --> Providers[MotionProvider e ScrollProvider]
  Layout --> Scene[Scene]
  Layout --> Navigation[Navigation]
  Layout --> Page[Page]
  Page --> Intro[Intro]
  Page --> Story[Story]
  Story --> Chapters[Chapters]
  Chapters --> Panel[Panel]
  Chapters --> Caption[Caption]
  Page --> Stack[Stack]
  Stack --> Icon[Icon]
  Icon --> Registry[IconRegistry]
  Page --> Projects[Projects]
  Projects --> Content[ContentLoader]
  Page --> Contact[Contact]
```
