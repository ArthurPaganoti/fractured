import type { ComponentPropsWithoutRef } from "react";
import { joinClassNames } from "@/lib/join-class-names";

const toneClassNames = {
  paper: "bg-paper text-ink",
  ink: "bg-ink text-paper",
  blood: "bg-blood text-on-accent",
} as const;

export type PanelTone = keyof typeof toneClassNames;

type PanelProperties = ComponentPropsWithoutRef<"section"> & {
  tone?: PanelTone;
};

export function Panel({ tone = "paper", className, children, ...properties }: PanelProperties) {
  return (
    <section
      data-animate="panel"
      className={joinClassNames(
        "@container border-4 border-ink shadow-panel",
        toneClassNames[tone],
        className,
      )}
      {...properties}
    >
      {children}
    </section>
  );
}
