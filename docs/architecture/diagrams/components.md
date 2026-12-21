# Componentes

```mermaid
flowchart TB
  Layout[Layout] --> Providers[MotionProvider e ScrollProvider]
  Layout --> Scene[Scene]
  Layout --> Navigation[Navigation]
  Layout --> Page[Page]
  Layout --> ProjectPage[ProjectPage]
  ProjectPage --> Content
  Page --> Intro[Intro]
  Page --> Story[Story]
  Story --> Chapters[Chapters]
  Chapters --> Panel[Panel]
  Chapters --> Caption[Caption]
  Page --> Stack[Stack]
  Stack --> Icon[Icon]
  Icon --> Registry[IconRegistry]
  Stack --> Content[ContentLoader]
  Page --> Projects[Projects]
  Projects --> Content
  Page --> Experience[Experience]
  Experience --> Content
  Page --> Education[Education]
  Education --> Content
  Page --> Contact[Contact]
  Contact --> Content
  Intro --> Content
```
