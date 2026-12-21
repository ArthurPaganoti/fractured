import { Caption } from "@/components/ui/Caption";

type SectionHeadingProperties = {
  id: string;
  title: string;
  caption: string;
};

export function SectionHeading({ id, title, caption }: SectionHeadingProperties) {
  return (
    <div data-animate="text" className="flex flex-col items-start gap-3">
      <Caption tone="crimson">{caption}</Caption>
      <h2 id={id} className="font-display text-heading uppercase">
        {title}
      </h2>
    </div>
  );
}
