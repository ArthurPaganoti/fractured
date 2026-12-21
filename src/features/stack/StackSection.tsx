import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/icons/Icon";
import { iconCategories, type IconCategory } from "@/icons/registry";
import { getStacks } from "@/lib/content/loader";

const categoryLabels: Record<IconCategory, string> = {
  backend: "Backend",
  messaging: "Mensageria",
  data: "Dados",
  infrastructure: "Infraestrutura",
  frontend: "Frontend",
  security: "Redes e segurança",
  tools: "Ferramentas",
  social: "Redes sociais",
};

export async function StackSection() {
  const stacks = await getStacks();
  const groups = iconCategories
    .map((category) => ({
      category,
      stacks: stacks
        .filter((stack) => stack.metadata.category === category)
        .toSorted((first, second) => first.metadata.name.localeCompare(second.metadata.name)),
    }))
    .filter((group) => group.stacks.length > 0);

  return (
    <section aria-labelledby="stack" className="flex scroll-mt-gutter flex-col gap-gutter">
      <SectionHeading id="stack" title="Stacks" caption="Com o que trabalho" />
      <div className="grid gap-gutter md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <Panel
            key={group.category}
            aria-labelledby={`stack-${group.category}`}
            className="flex flex-col gap-4 p-gutter"
          >
            <h3 id={`stack-${group.category}`} className="text-lead font-extrabold">
              {categoryLabels[group.category]}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {group.stacks.map(({ slug, metadata: stack }) => (
                <li
                  key={slug}
                  className="flex items-center gap-2 border-2 border-ink px-3 py-2 font-extrabold"
                >
                  <Icon name={stack.icon} className="size-6 shrink-0" />
                  {stack.name}
                </li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </section>
  );
}
