export type FrameVerdict = "lower" | "raise" | "keep";

const sampleSize = 60;
const toleranceDuration = 2000;
const headroomFactor = 0.8;
const interruptionDuration = 100;

export class FrameMonitor {
  private durations: number[] = [];
  private slowDuration = 0;
  private fastDuration = 0;

  constructor(private readonly targetDuration: number) {}

  record(duration: number): FrameVerdict {
    if (duration > interruptionDuration) {
      return "keep";
    }
    this.durations = [...this.durations, duration].slice(-sampleSize);
    if (this.durations.length < sampleSize) {
      return "keep";
    }

    const averageDuration =
      this.durations.reduce((total, value) => total + value, 0) / this.durations.length;
    this.slowDuration = averageDuration > this.targetDuration ? this.slowDuration + duration : 0;
    this.fastDuration =
      averageDuration < this.targetDuration * headroomFactor ? this.fastDuration + duration : 0;

    if (this.slowDuration >= toleranceDuration) {
      this.reset();
      return "lower";
    }
    if (this.fastDuration >= toleranceDuration) {
      this.reset();
      return "raise";
    }
    return "keep";
  }

  private reset() {
    this.durations = [];
    this.slowDuration = 0;
    this.fastDuration = 0;
  }
}
