import { describe, expect, it, vi } from "vitest";
import { getIcon } from "@/icons/registry";
import {
  getChapters,
  getExperiences,
  getProfile,
  getProject,
  getProjects,
  getStacks,
  listSlugs,
} from "@/lib/content/loader";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

describe("content", () => {
  it("validates every project against the schema", async () => {
    const projects = await getProjects();
    expect(projects.map((project) => project.slug)).toEqual(
      expect.arrayContaining([
        "wild-music",
        "rpg-hxh",
        "distributed-wagering-processor",
        "ajazz-linux",
      ]),
    );
  });

  it("orders projects by their order field without repeating it", async () => {
    const orders = (await getProjects()).map((project) => project.metadata.order);
    expect(orders).toEqual(orders.toSorted((first, second) => first - second));
    expect(new Set(orders).size).toBe(orders.length);
  });

  it("finds a project by slug and returns nothing for unknown slugs", async () => {
    expect((await getProject("wild-music"))?.metadata.title).toBe("Wild Music");
    expect(await getProject("missing-project")).toBeUndefined();
  });

  it("validates every stack and keeps its category in sync with the icon registry", async () => {
    const stacks = await getStacks();
    expect(stacks.length).toBeGreaterThan(0);
    for (const stack of stacks) {
      expect(stack.slug).toBe(stack.metadata.icon);
      expect(stack.metadata.category).toBe(getIcon(stack.metadata.icon).category);
    }
  });

  it("lists ongoing experiences first and then the most recently ended", async () => {
    const newestPositions = (await getExperiences()).map(
      (experience) => experience.metadata.positions[0],
    );
    const ends = newestPositions.map((position) => position?.end ?? "9999-12");
    expect(ends).toEqual(ends.toSorted().toReversed());
    expect(newestPositions[0]?.end).toBeUndefined();
  });

  it("keeps Crono Wise as one experience with the trainee and internship roles", async () => {
    const experiences = await getExperiences();
    const cronoWise = experiences.filter(
      (experience) => experience.metadata.company === "Crono Wise",
    );
    expect(cronoWise).toHaveLength(1);
    expect(cronoWise[0]?.metadata.positions.map((position) => position.role)).toEqual([
      "Trainee de Desenvolvimento",
      "Estagiário de Desenvolvimento",
    ]);
  });

  it("keeps only the agreed contact channels in the profile", async () => {
    const { metadata: profile } = await getProfile();
    expect(Object.keys(profile.contact).toSorted()).toEqual(["email", "github", "linkedin"]);
  });

  it("tells the story chapters in chronological order with unique scenes", async () => {
    const chapters = await getChapters();
    expect(chapters.map((chapter) => chapter.metadata.order)).toEqual([1, 2, 3, 4, 5]);
    expect(new Set(chapters.map((chapter) => chapter.metadata.scene)).size).toBe(chapters.length);
  });

  it("lists only mdx files as slugs", async () => {
    const slugs = await listSlugs("projects");
    expect(slugs.every((slug) => !slug.includes("."))).toBe(true);
  });
});
