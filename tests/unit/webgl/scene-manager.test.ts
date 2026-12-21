import { beforeEach, describe, expect, it } from "vitest";
import { useSceneStore } from "@/store/scene-store";
import { SceneManager } from "@/webgl/scene-manager";

describe("SceneManager", () => {
  beforeEach(() => {
    useSceneStore.setState({ effect: "paperGrain", uniforms: { dissolveProgress: 0 } });
  });

  it("switches the active effect", () => {
    new SceneManager().setEffect("inkDissolve");
    expect(useSceneStore.getState().effect).toBe("inkDissolve");
  });

  it("updates a uniform", () => {
    new SceneManager().setUniform("dissolveProgress", 0.4);
    expect(useSceneStore.getState().uniforms.dissolveProgress).toBe(0.4);
  });
});
