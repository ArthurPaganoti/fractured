import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Caption } from "@/components/ui/Caption";
import { Navigation } from "@/components/ui/Navigation";
import { Panel } from "@/components/ui/Panel";
import { PanelTitle } from "@/components/ui/PanelTitle";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackList } from "@/components/ui/StackList";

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

describe("PanelTitle", () => {
  it("sizes the title by its longest word", () => {
    render(<PanelTitle id="title">Distributed Wagering Processor</PanelTitle>);
    const heading = screen.getByRole("heading", {
      level: 1,
      name: "Distributed Wagering Processor",
    });
    expect(heading.style.getPropertyValue("--title-letters")).toBe("11");
  });
});

describe("SectionHeading", () => {
  it("renders the caption and a second level heading with the anchor id", () => {
    render(<SectionHeading id="projects" title="Projetos" caption="Em destaque" />);
    expect(screen.getByRole("heading", { level: 2, name: "Projetos" }).id).toBe("projects");
    expect(screen.getByText("Em destaque")).toBeDefined();
  });
});

describe("StackList", () => {
  it("lists every stack by its registered title", () => {
    render(<StackList label="Tecnologias" stacks={["java", "spring-boot"]} />);
    const list = screen.getByRole("list", { name: "Tecnologias" });
    expect(list.textContent).toBe("JavaSpring Boot");
  });
});
