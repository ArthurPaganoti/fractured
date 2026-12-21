import { SectionHeading } from "@/components/ui/SectionHeading";
import { StoryAnnouncer } from "@/features/story/StoryAnnouncer";
import { StoryChapter } from "@/features/story/StoryChapter";
import { getChapters } from "@/lib/content/loader";

export async function StorySection() {
  const chapters = await getChapters();
  const announcements = chapters.map(({ slug, metadata }) => ({
    id: slug,
    text: `Capítulo ${metadata.order}: ${metadata.title}, ${metadata.place}, ${metadata.period}`,
  }));

  return (
    <section aria-labelledby="story" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="story" title="História" caption="Como cheguei aqui" />
      <StoryAnnouncer announcements={announcements} />
      <div className="flex flex-col">
        {chapters.map(({ slug, metadata }) => (
          <StoryChapter key={slug} slug={slug} chapter={metadata} />
        ))}
      </div>
    </section>
  );
}
