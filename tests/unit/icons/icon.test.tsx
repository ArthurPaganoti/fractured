import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "@/icons/Icon";

describe("Icon", () => {
  it("hides decorative icons from assistive technology", () => {
    const { container } = render(<Icon name="docker" />);
    const iconElement = container.querySelector("svg");
    expect(iconElement).toHaveProperty("ariaHidden", "true");
    expect(iconElement?.getAttribute("fill")).toBe("currentColor");
  });

  it("exposes labelled icons as images", () => {
    render(<Icon name="typescript" label="TypeScript" />);
    expect(screen.getByRole("img", { name: "TypeScript" })).toBeDefined();
  });
});
