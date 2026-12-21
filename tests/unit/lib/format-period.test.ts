import { describe, expect, it } from "vitest";
import { formatMonth, formatPeriod } from "@/lib/format-period";

describe("formatPeriod", () => {
  it("formats a month in Brazilian Portuguese", () => {
    expect(formatMonth("2026-03")).toBe("mar/2026");
  });

  it("formats closed and ongoing periods", () => {
    expect(formatPeriod("2025-08", "2026-03")).toBe("ago/2025 – mar/2026");
    expect(formatPeriod("2026-03")).toBe("mar/2026 – presente");
  });
});
