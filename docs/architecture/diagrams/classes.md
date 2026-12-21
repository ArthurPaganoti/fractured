# Classes

```mermaid
classDiagram
  class StoryController {
    +chapters: Chapter[]
    +register(chapter)
    +onProgress(progress)
    +currentChapter() Chapter
  }
  class Chapter {
    +id: string
    +range: [number, number]
    +effect: EffectName
    +timeline() Timeline
  }
  class MotionManager {
    +quality: Quality
    +detect() Quality
    +override(quality)
  }
  class SceneManager {
    +setEffect(name)
    +setUniform(key, value)
  }
  class IconRegistry {
    +get(name) IconMeta
    +byCategory(category) IconMeta[]
  }
  StoryController "1" --> "*" Chapter
  StoryController --> SceneManager
  StoryController --> MotionManager
```
