import { create } from "zustand";

export const effectNames = ["paperGrain", "inkDissolve"] as const;
export type EffectName = (typeof effectNames)[number];

export const renderLevels = ["high", "medium", "low", "off"] as const;
export type RenderLevel = (typeof renderLevels)[number];

export type UniformName = "dissolveProgress";

type SceneState = {
  effect: EffectName;
  uniforms: Record<UniformName, number>;
  renderLevel: RenderLevel;
  setEffect: (effect: EffectName) => void;
  setUniform: (name: UniformName, value: number) => void;
  setRenderLevel: (renderLevel: RenderLevel) => void;
};

export const useSceneStore = create<SceneState>()((set) => ({
  effect: "paperGrain",
  uniforms: { dissolveProgress: 0 },
  renderLevel: "high",
  setEffect: (effect) => set((state) => (state.effect === effect ? state : { effect })),
  setUniform: (name, value) =>
    set((state) =>
      state.uniforms[name] === value ? state : { uniforms: { ...state.uniforms, [name]: value } },
    ),
  setRenderLevel: (renderLevel) => set({ renderLevel }),
}));
