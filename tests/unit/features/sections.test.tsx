import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/features/contact/ContactSection";
import { EducationSection } from "@/features/education/EducationSection";
import { ExperienceSection } from "@/features/experience/ExperienceSection";
import { IntroSection } from "@/features/intro/IntroSection";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { StackSection } from "@/features/stack/StackSection";
import { StorySection } from "@/features/story/StorySection";
import { listSlugs } from "@/lib/content/loader";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

describe("IntroSection", () => {
  it("shows the name as the page heading and the summary", async () => {
    render(await IntroSection());
    expect(screen.getByRole("heading", { level: 1, name: "Arthur Paganoti" })).toBeDefined();
    expect(screen.getByText(/gosto de entender os problemas a fundo/)).toBeDefined();
  });
});

describe("StorySection", () => {
  it("tells the chapters in order with a scene for each one", async () => {
    render(await StorySection());
    for (const title of ["Origem", "Sinal", "Servidor", "Escudo", "Fluxo"]) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeDefined();
    }
    expect(screen.getAllByRole("img")).toHaveLength(5);
    expect(screen.getByText("Hoje: microsserviços em Java, Spring Boot e Kafka.")).toBeDefined();
  });
});

describe("ProjectsSection", () => {
  it("links every featured project to its own page", async () => {
    render(await ProjectsSection());
    const link = screen.getByRole("link", { name: /Ver projeto Wild Music/ });
    expect(link.getAttribute("href")).toBe("/projects/wild-music");
    const slugs = await listSlugs("projects");
    expect(screen.getAllByRole("link", { name: /Ver projeto/ })).toHaveLength(slugs.length);
  });
});

describe("ExperienceSection", () => {
  it("groups the roles of a company under one entry, newest first", async () => {
    render(await ExperienceSection());
    const [firstCompany] = screen.getAllByRole("heading", { level: 3 });
    expect(firstCompany?.textContent).toBe("Crono Wise");
    const roles = screen.getAllByRole("heading", { level: 4 }).map((role) => role.textContent);
    expect(roles.slice(0, 2)).toEqual([
      "Trainee de Desenvolvimento",
      "Estagiário de Desenvolvimento",
    ]);
    expect(screen.getByText("ago/2025 – presente")).toBeDefined();
    expect(screen.getByText("mar/2026 – presente")).toBeDefined();
  });
});

describe("StackSection", () => {
  it("groups stacks by category", async () => {
    render(await StackSection());
    const backend = screen.getByRole("region", { name: "Backend" });
    expect(within(backend).getByText("Java")).toBeDefined();
    expect(within(backend).getByText("Spring Boot")).toBeDefined();
    expect(screen.queryByText(/Avançado|Intermediário|Básico/)).toBeNull();
  });
});

describe("EducationSection", () => {
  it("shows the degree, certifications and languages", async () => {
    render(await EducationSection());
    expect(screen.getByText("Bacharelado em Ciência da Computação")).toBeDefined();
    expect(screen.getByRole("heading", { name: "Graduação" })).toBeDefined();
    expect(screen.getByText("Cursando o 8º período")).toBeDefined();
    expect(screen.getByText("MTCRE: MikroTik Certified Routing Engineer")).toBeDefined();
    expect(screen.getByText("Inglês")).toBeDefined();
  });
});

describe("ContactSection", () => {
  it("shows the e-mail address and names the other channels without raw links", async () => {
    render(await ContactSection());
    expect(screen.getByText("paganotiarthur@gmail.com")).toBeDefined();
    expect(screen.queryByText(/linkedin\.com|github\.com/)).toBeNull();
  });

  it("offers only e-mail, LinkedIn and GitHub", async () => {
    render(await ContactSection());
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "mailto:paganotiarthur@gmail.com",
      "https://www.linkedin.com/in/arthur-paganoti/",
      "https://github.com/ArthurPaganoti",
    ]);
  });
});
