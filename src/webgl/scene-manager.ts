import { type EffectName, type UniformName, useSceneStore } from "@/store/scene-store";

export class SceneManager {
  setEffect(name: EffectName) {
    useSceneStore.getState().setEffect(name);
  }

  setUniform(name: UniformName, value: number) {
    useSceneStore.getState().setUniform(name, value);
  }
}

export const sceneManager = new SceneManager();
