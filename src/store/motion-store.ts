import { create } from "zustand";

export const qualities = ["full", "lite", "reduced"] as const;

export type Quality = (typeof qualities)[number];

type MotionState = {
  detectedQuality: Quality | undefined;
  chosenQuality: Quality | undefined;
  progress: number;
  chapterId: string | undefined;
  setDetectedQuality: (quality: Quality) => void;
  setChosenQuality: (quality: Quality | undefined) => void;
  setProgress: (progress: number) => void;
  setChapterId: (chapterId: string | undefined) => void;
};

export const useMotionStore = create<MotionState>()((set) => ({
  detectedQuality: undefined,
  chosenQuality: undefined,
  progress: 0,
  chapterId: undefined,
  setDetectedQuality: (quality) => set({ detectedQuality: quality }),
  setChosenQuality: (quality) => set({ chosenQuality: quality }),
  setProgress: (progress) => set({ progress }),
  setChapterId: (chapterId) => set({ chapterId }),
}));

export function selectQuality(state: MotionState): Quality | undefined {
  return state.chosenQuality ?? state.detectedQuality;
}
