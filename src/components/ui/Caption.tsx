import type { ComponentPropsWithoutRef } from "react";
import { joinClassNames } from "@/lib/join-class-names";

const toneClassNames = {
  paper: "bg-paper text-ink",
  crimson: "bg-crimson text-on-accent",
} as const;

export type CaptionTone = keyof typeof toneClassNames;

type CaptionProperties = ComponentPropsWithoutRef<"p"> & {
  tone?: CaptionTone;
};

export function Caption({ tone = "paper", className, children, ...properties }: CaptionProperties) {
  return (
    <p
      className={joinClassNames(
        "inline-block max-w-reading self-start border-3 border-ink px-4 py-2 text-caption font-extrabold uppercase shadow-caption",
        toneClassNames[tone],
        className,
      )}
      {...properties}
    >
      {children}
    </p>
  );
}
