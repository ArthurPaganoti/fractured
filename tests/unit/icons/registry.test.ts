import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getIconsByCategory, iconCategories, iconNames, iconRegistry } from "@/icons/registry";

describe("iconRegistry", () => {
  it("has a source svg for every icon", () => {
    for (const name of iconNames) {
      expect(existsSync(path.join("src/icons/svg", `${name}.svg`))).toBe(true);
    }
  });

  it("registers every source svg", () => {
    const sourceNames = readdirSync("src/icons/svg").map((fileName) =>
      path.basename(fileName, ".svg"),
    );
    expect(sourceNames.toSorted()).toEqual(iconNames.toSorted());
  });

  it("keeps valid metadata for every icon", () => {
    for (const name of iconNames) {
      const icon = iconRegistry[name];
      expect(icon.title.length).toBeGreaterThan(0);
      expect(icon.color).toMatch(/^#[\dA-F]{6}$/);
      expect(icon.link).toMatch(/^https:\/\//);
      expect(iconCategories).toContain(icon.category);
    }
  });

  it("groups every icon into exactly one category", () => {
    const grouped = iconCategories.flatMap((category) => getIconsByCategory(category));
    expect(grouped.toSorted()).toEqual(iconNames.toSorted());
  });
});
