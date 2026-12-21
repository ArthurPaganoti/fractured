# Componentes

Árvore real a partir de `RootLayout`, da página inicial e da página de projeto.

```mermaid
flowchart TB
  Layout[RootLayout] --> Header[header]
  Header --> Navigation
  Header --> MotionToggle
  Header --> ThemeToggle
  Layout --> Children{{children}}
  Layout --> MotionProvider
  Layout --> SceneLoader
  SceneLoader -.->|import dinâmico| WebglScene[Scene]
  WebglScene --> Canvas
  Canvas --> PaperGrain
  Canvas --> InkDissolve
  Canvas --> RenderLoop
  Children --> HomePage
  Children --> ProjectPage
  HomePage --> IntroSection
  HomePage --> StorySection
  HomePage --> ExperienceSection
  HomePage --> ProjectsSection
  HomePage --> StackSection
  HomePage --> EducationSection
  HomePage --> ContactSection
  StorySection --> StoryAnnouncer
  StorySection --> StoryChapter
  StoryChapter --> SceneMap[scenes]
  SceneMap --> OriginScene
  SceneMap --> SignalScene
  SceneMap --> ServerScene
  SceneMap --> ShieldScene
  SceneMap --> StreamScene
  OriginScene --> SceneArt
  SignalScene --> SceneArt
  ServerScene --> SceneArt
  ShieldScene --> SceneArt
  StreamScene --> SceneArt
  ProjectsSection -.->|Ver projeto| ProjectPage
  subgraph ui [components/ui e icons]
    Panel
    PanelTitle
    SectionHeading
    Caption
    StackList
    Icon
  end
  IntroSection --> Panel
  IntroSection --> PanelTitle
  StoryChapter --> Caption
  StorySection --> SectionHeading
  ExperienceSection --> StackList
  ProjectsSection --> StackList
  StackSection --> Icon
  ContactSection --> Icon
  ProjectPage --> Panel
  ProjectPage --> PanelTitle
  ProjectPage --> StackList
  SectionHeading --> Caption
  StackList --> Icon
```
