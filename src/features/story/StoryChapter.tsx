import { Caption } from "@/components/ui/Caption";
import { scenes } from "@/features/story/scenes/scenes";
import type { ChapterMetadata } from "@/lib/content/schemas";

type StoryChapterProperties = {
  slug: string;
  chapter: ChapterMetadata;
};

export function StoryChapter({ slug, chapter }: StoryChapterProperties) {
  const Scene = scenes[chapter.scene];

  return (
    <section
      data-chapter={slug}
      aria-labelledby={`chapter-${slug}`}
      className="grid min-h-svh content-center items-center gap-4 py-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-gutter lg:py-gutter"
    >
      <div data-story="text" className="@container flex w-full flex-col items-start gap-3 lg:gap-6">
        <Caption tone="crimson" data-story="kicker">
          {`Capítulo ${chapter.order} · ${chapter.period}`}
        </Caption>
        <h3
          id={`chapter-${slug}`}
          className="font-display text-chapter whitespace-nowrap uppercase"
        >
          <span className="sr-only">{chapter.title}</span>
          <span aria-hidden="true">
            {[...chapter.title].map((letter, index) => (
              <span key={`${letter}-${index}`} data-story="letter" className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </h3>
        <p className="text-lead font-extrabold uppercase">{chapter.place}</p>
        <ol className="flex flex-col items-start gap-2 lg:gap-3">
          {chapter.captions.map((caption) => (
            <li key={caption}>
              <Caption data-story="caption">{caption}</Caption>
            </li>
          ))}
        </ol>
      </div>
      <div data-story="scene">
        <Scene />
      </div>
    </section>
  );
}
