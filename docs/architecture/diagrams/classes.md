# Classes

Classes, stores e funções de conteúdo com os nomes usados no código.

```mermaid
classDiagram
  class MotionManager {
    +quality Quality
    +detect() Promise~Quality~
    +override(quality)
  }
  class StoryController {
    -chapters Chapter[]
    -progress number
    +register(chapter)
    +currentChapter() Chapter
    +onProgress(progress)
    +reset()
  }
  class Chapter {
    +id string
    +range() ChapterRange
    +effect EffectName
    +timeline()
  }
  class SceneManager {
    +setEffect(name)
    +setUniform(name, value)
  }
  class FrameMonitor {
    -durations number[]
    -slowDuration number
    -fastDuration number
    -targetDuration number
    +record(duration) FrameVerdict
    -reset()
  }
  class ThemeManager {
    +detect() Theme
    +choose(theme)
    +followSystem()
  }
  class MotionState {
    <<useMotionStore>>
    +detectedQuality Quality
    +chosenQuality Quality
    +progress number
    +chapterId string
    +setDetectedQuality(quality)
    +setChosenQuality(quality)
    +setProgress(progress)
    +setChapterId(chapterId)
  }
  class SceneState {
    <<useSceneStore>>
    +effect EffectName
    +uniforms Record~UniformName, number~
    +renderLevel RenderLevel
    +setEffect(effect)
    +setUniform(name, value)
    +setRenderLevel(renderLevel)
  }
  class ThemeState {
    <<useThemeStore>>
    +theme Theme
    +setTheme(theme)
  }
  class RenderLoop {
    <<component>>
  }
  class loader {
    <<module>>
    +listSlugs(collection) Promise~string[]~
    +getProjects() Promise~ContentEntry[]~
    +getProject(slug) Promise~ContentEntry~
    +getStacks() Promise~ContentEntry[]~
    +getExperiences() Promise~ContentEntry[]~
    +getChapters() Promise~ContentEntry[]~
    +getProfile() Promise~ContentEntry~
  }
  class ContentEntry {
    +slug string
    +metadata Metadata
    +Content MDXContent
  }
  StoryController "1" --> "*" Chapter
  StoryController --> SceneManager
  StoryController --> MotionState
  MotionManager --> MotionState
  SceneManager --> SceneState
  ThemeManager --> ThemeState
  RenderLoop --> FrameMonitor
  RenderLoop --> SceneState
  RenderLoop --> MotionState
  loader --> ContentEntry
```
