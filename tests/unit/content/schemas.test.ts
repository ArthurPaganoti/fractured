import { describe, expect, it } from "vitest";
import {
  chapterSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  stackSchema,
} from "@/lib/content/schemas";

const validProject = {
  title: "Projeto",
  slug: "projeto",
  summary: "Resumo",
  stacks: ["java"],
  links: [{ label: "Repositório", href: "https://github.com/example/projeto" }],
  date: "2026-01",
  order: 1,
};

describe("projectSchema", () => {
  it("accepts a complete project", () => {
    expect(projectSchema.safeParse(validProject).success).toBe(true);
  });

  it("rejects a project without a required field", () => {
    const { summary, ...projectWithoutSummary } = validProject;
    expect(summary).toBeDefined();
    expect(projectSchema.safeParse(projectWithoutSummary).success).toBe(false);
  });

  it("requires at least one link", () => {
    expect(projectSchema.safeParse({ ...validProject, links: [] }).success).toBe(false);
  });

  it("rejects unknown icons, invalid slugs, insecure links and unknown fields", () => {
    expect(projectSchema.safeParse({ ...validProject, stacks: ["cobol"] }).success).toBe(false);
    expect(projectSchema.safeParse({ ...validProject, slug: "Projeto Novo" }).success).toBe(false);
    expect(
      projectSchema.safeParse({
        ...validProject,
        links: [{ label: "Site", href: "http://example.com" }],
      }).success,
    ).toBe(false);
    expect(projectSchema.safeParse({ ...validProject, extra: true }).success).toBe(false);
  });
});

describe("experienceSchema", () => {
  const position = {
    role: "Cargo",
    start: "2025-01",
    highlights: ["Conquista"],
  };
  const validExperience = { company: "Empresa", positions: [position] };

  it("accepts an ongoing experience and defaults its stacks", () => {
    const result = experienceSchema.safeParse(validExperience);
    expect(result.success && result.data.stacks).toEqual([]);
  });

  it("rejects a position ending before its start and malformed months", () => {
    expect(
      experienceSchema.safeParse({
        ...validExperience,
        positions: [{ ...position, end: "2024-12" }],
      }).success,
    ).toBe(false);
    expect(
      experienceSchema.safeParse({
        ...validExperience,
        positions: [{ ...position, start: "2025-13" }],
      }).success,
    ).toBe(false);
  });

  it("requires positions from newest to oldest and at least one highlight", () => {
    const olderPosition = { ...position, start: "2024-01", end: "2025-01" };
    expect(
      experienceSchema.safeParse({ ...validExperience, positions: [olderPosition, position] })
        .success,
    ).toBe(false);
    expect(
      experienceSchema.safeParse({
        ...validExperience,
        positions: [{ ...position, highlights: [] }],
      }).success,
    ).toBe(false);
  });
});

describe("stackSchema", () => {
  it("rejects a stack whose icon does not exist", () => {
    expect(
      stackSchema.safeParse({ name: "Cobol", icon: "cobol", category: "backend" }).success,
    ).toBe(false);
  });

  it("rejects fields that are no longer part of a stack", () => {
    expect(
      stackSchema.safeParse({ name: "Java", icon: "java", category: "backend", level: "advanced" })
        .success,
    ).toBe(false);
  });
});

describe("profileSchema", () => {
  const validProfile = {
    name: "Nome",
    headline: "Título",
    location: "Cidade",
    contact: {
      email: "nome@example.com",
      linkedin: "https://www.linkedin.com/in/nome/",
      github: "https://github.com/nome",
    },
    education: [],
    certifications: [],
    languages: [],
  };

  it("accepts a profile with only the agreed contact channels", () => {
    expect(profileSchema.safeParse(validProfile).success).toBe(true);
  });

  it("rejects any extra contact channel", () => {
    expect(
      profileSchema.safeParse({
        ...validProfile,
        contact: { ...validProfile.contact, phone: "000" },
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid e-mail", () => {
    expect(
      profileSchema.safeParse({
        ...validProfile,
        contact: { ...validProfile.contact, email: "nome" },
      }).success,
    ).toBe(false);
  });
});

describe("chapterSchema", () => {
  const validChapter = {
    title: "Origem",
    place: "IF Goiano",
    period: "2022",
    order: 1,
    scene: "origin",
    captions: ["Começa o bacharelado."],
  };

  it("accepts a complete chapter", () => {
    expect(chapterSchema.safeParse(validChapter).success).toBe(true);
  });

  it("rejects unknown scenes and more than three captions", () => {
    expect(chapterSchema.safeParse({ ...validChapter, scene: "castle" }).success).toBe(false);
    expect(
      chapterSchema.safeParse({ ...validChapter, captions: ["um", "dois", "três", "quatro"] })
        .success,
    ).toBe(false);
  });
});
