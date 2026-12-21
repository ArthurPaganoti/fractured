import { qualities, type Quality, selectQuality, useMotionStore } from "@/store/motion-store";

type BatteryStatus = {
  charging: boolean;
  level: number;
};

type DeviceNavigator = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
  getBattery?: () => Promise<BatteryStatus>;
};

const storageKey = "fractured-motion";
const minimumMemory = 4;
const minimumProcessors = 4;
const lowBatteryLevel = 0.2;

function isQuality(value: unknown): value is Quality {
  return qualities.includes(value as Quality);
}

async function hasLowBattery(deviceNavigator: DeviceNavigator) {
  if (!deviceNavigator.getBattery) {
    return false;
  }
  const battery = await deviceNavigator.getBattery().catch(() => undefined);
  return battery !== undefined && !battery.charging && battery.level < lowBatteryLevel;
}

export class MotionManager {
  get quality() {
    return selectQuality(useMotionStore.getState());
  }

  async detect(): Promise<Quality> {
    const deviceNavigator = navigator as DeviceNavigator;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasWeakDevice =
      (deviceNavigator.deviceMemory ?? minimumMemory) < minimumMemory ||
      deviceNavigator.hardwareConcurrency < minimumProcessors;
    const savesData = deviceNavigator.connection?.saveData === true;

    let quality: Quality = "full";
    if (prefersReducedMotion) {
      quality = "reduced";
    } else if (hasWeakDevice || savesData || (await hasLowBattery(deviceNavigator))) {
      quality = "lite";
    }

    const storedQuality = window.localStorage.getItem(storageKey);
    useMotionStore
      .getState()
      .setChosenQuality(isQuality(storedQuality) ? storedQuality : undefined);
    useMotionStore.getState().setDetectedQuality(quality);
    return quality;
  }

  override(quality: Quality | undefined) {
    if (quality) {
      window.localStorage.setItem(storageKey, quality);
    } else {
      window.localStorage.removeItem(storageKey);
    }
    useMotionStore.getState().setChosenQuality(quality);
  }
}

export const motionManager = new MotionManager();
