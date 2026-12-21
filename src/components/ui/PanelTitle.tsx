import type { CSSProperties } from "react";

type PanelTitleProperties = {
  id: string;
  children: string;
};

export function PanelTitle({ id, children }: PanelTitleProperties) {
  const longestWordLength = Math.max(...children.split(/\s+/).map((word) => word.length));
  const style = { "--title-letters": longestWordLength } as CSSProperties;

  return (
    <h1 id={id} style={style} className="font-display text-panel-title uppercase">
      {children}
    </h1>
  );
}
