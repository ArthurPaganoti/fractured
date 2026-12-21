import { joinClassNames } from "@/lib/join-class-names";

export type NavigationItem = {
  label: string;
  href: string;
};

type NavigationProperties = {
  label: string;
  items: NavigationItem[];
  className?: string;
};

export function Navigation({ label, items, className }: NavigationProperties) {
  return (
    <nav
      aria-label={label}
      className={joinClassNames("border-3 border-ink bg-paper shadow-caption", className)}
    >
      <ul className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center">
        {items.map((item) => (
          <li
            key={item.href}
            className="flex items-center before:size-2 before:rotate-45 before:bg-crimson first:before:hidden max-sm:before:hidden"
          >
            <a
              href={item.href}
              className="flex min-h-11 min-w-11 flex-1 items-center justify-center px-4 text-caption font-extrabold uppercase transition-colors hover:text-crimson focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson motion-reduce:transition-none"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
