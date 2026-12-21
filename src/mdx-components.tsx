import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  p: ({ children }) => <p className="max-w-reading text-body">{children}</p>,
  ul: ({ children }) => <ul className="flex max-w-reading flex-col gap-2">{children}</ul>,
  li: ({ children }) => (
    <li className="flex gap-3 before:mt-2.5 before:size-2 before:shrink-0 before:rotate-45 before:bg-crimson">
      <span>{children}</span>
    </li>
  ),
  h2: ({ children }) => <h2 className="font-display text-heading uppercase">{children}</h2>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="underline decoration-crimson decoration-2 underline-offset-4 hover:text-crimson focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-crimson"
    >
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="border-2 border-ink bg-paper px-1 font-mono text-caption">{children}</code>
  ),
  strong: ({ children }) => <strong className="font-extrabold">{children}</strong>,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
