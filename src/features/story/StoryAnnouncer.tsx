"use client";

import { useMotionStore } from "@/store/motion-store";

type Announcement = {
  id: string;
  text: string;
};

export function StoryAnnouncer({ announcements }: { announcements: Announcement[] }) {
  const chapterId = useMotionStore((state) => state.chapterId);
  const announcement = announcements.find(({ id }) => id === chapterId);

  return (
    <p aria-live="polite" className="sr-only">
      {announcement?.text ?? ""}
    </p>
  );
}
