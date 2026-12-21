import { readdir } from "node:fs/promises";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import { cacheLife } from "next/cache";
import type { z } from "zod";
import {
  chapterSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  slugPattern,
  stackSchema,
  type ChapterMetadata,
  type ExperienceMetadata,
  type ProfileMetadata,
  type ProjectMetadata,
  type StackMetadata,
} from "@/lib/content/schemas";

export type ContentEntry<Metadata> = {
  slug: string;
  metadata: Metadata;
  Content: MDXContent;
};

type MdxModule = {
  default: MDXContent;
  metadata?: unknown;
};

const contentDirectory = path.join(process.cwd(), "src/content");

export const collections = ["projects", "stacks", "experiences", "chapters"] as const;

export type Collection = (typeof collections)[number];

export async function listSlugs(collection: Collection): Promise<string[]> {
  "use cache";
  cacheLife("max");
  const fileNames = await readdir(path.join(contentDirectory, collection));
  return fileNames
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => path.basename(fileName, ".mdx"))
    .toSorted();
}

async function importEntry(collection: Collection, slug: string): Promise<MdxModule> {
  return import(`@/content/${collection}/${slug}.mdx`);
}

async function importProfile(): Promise<MdxModule> {
  return import("@/content/profile.mdx");
}

function parseMetadata<Schema extends z.ZodType>(
  schema: Schema,
  mdxModule: MdxModule,
  source: string,
): z.infer<Schema> {
  const result = schema.safeParse(mdxModule.metadata);
  if (!result.success) {
    throw new Error(`Invalid content metadata in ${source}: ${result.error.message}`);
  }
  return result.data;
}

async function loadEntry<Schema extends z.ZodType>(
  collection: Collection,
  slug: string,
  schema: Schema,
): Promise<ContentEntry<z.infer<Schema>>> {
  const mdxModule = await importEntry(collection, slug);
  const metadata = parseMetadata(schema, mdxModule, `${collection}/${slug}.mdx`);
  return { slug, metadata, Content: mdxModule.default };
}

async function loadCollection<Schema extends z.ZodType>(
  collection: Collection,
  schema: Schema,
): Promise<ContentEntry<z.infer<Schema>>[]> {
  const slugs = await listSlugs(collection);
  return Promise.all(slugs.map((slug) => loadEntry(collection, slug, schema)));
}

export async function getProjects(): Promise<ContentEntry<ProjectMetadata>[]> {
  const projects = await loadCollection("projects", projectSchema);
  for (const project of projects) {
    if (project.metadata.slug !== project.slug) {
      throw new Error(
        `Project slug ${project.metadata.slug} does not match file ${project.slug}.mdx`,
      );
    }
  }
  return projects.toSorted((first, second) => first.metadata.order - second.metadata.order);
}

export async function getProject(slug: string): Promise<ContentEntry<ProjectMetadata> | undefined> {
  if (!slugPattern.test(slug)) {
    return undefined;
  }
  const mdxModule = await importEntry("projects", slug).catch(() => undefined);
  if (!mdxModule) {
    return undefined;
  }
  const metadata = parseMetadata(projectSchema, mdxModule, `projects/${slug}.mdx`);
  if (metadata.slug !== slug) {
    return undefined;
  }
  return { slug, metadata, Content: mdxModule.default };
}

export async function getStacks(): Promise<ContentEntry<StackMetadata>[]> {
  return loadCollection("stacks", stackSchema);
}

function recencyKey(experience: ExperienceMetadata): string {
  const newest = experience.positions[0];
  const end = newest?.end ?? "9999-12";
  return `${end}|${newest?.start ?? ""}`;
}

export async function getExperiences(): Promise<ContentEntry<ExperienceMetadata>[]> {
  const experiences = await loadCollection("experiences", experienceSchema);
  return experiences.toSorted((first, second) =>
    recencyKey(second.metadata).localeCompare(recencyKey(first.metadata)),
  );
}

export async function getChapters(): Promise<ContentEntry<ChapterMetadata>[]> {
  const chapters = await loadCollection("chapters", chapterSchema);
  return chapters.toSorted((first, second) => first.metadata.order - second.metadata.order);
}

export async function getProfile(): Promise<ContentEntry<ProfileMetadata>> {
  const mdxModule = await importProfile();
  const metadata = parseMetadata(profileSchema, mdxModule, "profile.mdx");
  return { slug: "profile", metadata, Content: mdxModule.default };
}
