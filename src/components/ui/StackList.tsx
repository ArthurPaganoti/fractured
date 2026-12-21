import { Icon } from "@/icons/Icon";
import { getIcon, type IconName } from "@/icons/registry";

type StackListProperties = {
  label: string;
  stacks: IconName[];
};

export function StackList({ label, stacks }: StackListProperties) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {stacks.map((stack) => (
        <li
          key={stack}
          className="flex items-center gap-2 border-2 border-ink bg-paper px-2 py-1 text-caption font-extrabold text-ink uppercase"
        >
          <Icon name={stack} className="size-4" />
          {getIcon(stack).title}
        </li>
      ))}
    </ul>
  );
}
