import { getIcon, type IconName } from "@/icons/registry";

type IconProperties = {
  name: IconName;
  label?: string;
  className?: string;
};

export function Icon({ name, label, className }: IconProperties) {
  const { component: IconComponent } = getIcon(name);

  if (label) {
    return <IconComponent role="img" aria-label={label} className={className} />;
  }

  return <IconComponent aria-hidden="true" className={className} />;
}
