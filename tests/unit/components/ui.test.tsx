import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Caption } from "@/components/ui/Caption";
import { Navigation } from "@/components/ui/Navigation";
import { Panel } from "@/components/ui/Panel";

describe("Panel", () => {
  it("renders a labelled region with the chosen tone", () => {
    render(
      <Panel tone="ink" aria-label="Quadro">
        Conteúdo
      </Panel>,
    );
    const region = screen.getByRole("region", { name: "Quadro" });
    expect(region.className).toContain("bg-ink");
  });
});

describe("Caption", () => {
  it("renders the text with the chosen tone", () => {
    render(<Caption tone="crimson">Legenda</Caption>);
    expect(screen.getByText("Legenda").className).toContain("bg-crimson");
  });
});

describe("Navigation", () => {
  it("renders every item as a link inside a labelled navigation", () => {
    const items = [
      { label: "Início", href: "#inicio" },
      { label: "Projetos", href: "#projetos" },
    ];
    render(<Navigation label="Principal" items={items} />);
    const navigation = screen.getByRole("navigation", { name: "Principal" });
    expect(navigation).toBeDefined();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Projetos" }).getAttribute("href")).toBe("#projetos");
  });
});
