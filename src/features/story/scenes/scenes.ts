import type { ComponentType } from "react";
import { OriginScene } from "@/features/story/scenes/OriginScene";
import { ServerScene } from "@/features/story/scenes/ServerScene";
import { ShieldScene } from "@/features/story/scenes/ShieldScene";
import { SignalScene } from "@/features/story/scenes/SignalScene";
import { StreamScene } from "@/features/story/scenes/StreamScene";
import type { SceneName } from "@/lib/content/schemas";

export const scenes: Record<SceneName, ComponentType> = {
  origin: OriginScene,
  signal: SignalScene,
  server: ServerScene,
  shield: ShieldScene,
  stream: StreamScene,
};
