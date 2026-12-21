import { z } from "zod";
import { iconCategories, iconNames, type IconName } from "@/icons/registry";

const iconNameSchema = z.enum(iconNames as [IconName, ...IconName[]]);

const monthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export const slugPattern = /^[a-z\d]+(?:-[a-z\d]+)*$/;

const slugSchema = z.string().regex(slugPattern);

const httpsLinkSchema = z.url({ protocol: /^https$/ });

export const stackSchema = z.strictObject({
  name: z.string().min(1),
  icon: iconNameSchema,
  category: z.enum(iconCategories),
});

export const projectSchema = z.strictObject({
  title: z.string().min(1),
  slug: slugSchema,
  summary: z.string().min(1).max(200),
  stacks: z.array(iconNameSchema).min(1),
  links: z.array(z.strictObject({ label: z.string().min(1), href: httpsLinkSchema })).min(1),
  cover: z.string().startsWith("/images/").optional(),
  date: monthSchema,
  order: z.number().int().positive(),
});

export const workModes = ["remote", "on-site", "hybrid"] as const;

const positionSchema = z
  .strictObject({
    role: z.string().min(1),
    employment: z.string().min(1).optional(),
    start: monthSchema,
    end: monthSchema.optional(),
    highlights: z.array(z.string().min(1)).min(1),
  })
  .refine((position) => !position.end || position.end >= position.start, {
    message: "end must not come before start",
    path: ["end"],
  });

export const experienceSchema = z
  .strictObject({
    company: z.string().min(1),
    location: z.string().min(1).optional(),
    workMode: z.enum(workModes).optional(),
    positions: z.array(positionSchema).min(1),
    stacks: z.array(iconNameSchema).default([]),
  })
  .refine(
    (experience) =>
      experience.positions.every(
        (position, index) =>
          index === 0 || position.start <= (experience.positions[index - 1]?.start ?? ""),
      ),
    { message: "positions must be listed from newest to oldest", path: ["positions"] },
  );

export const sceneNames = ["origin", "signal", "server", "shield", "stream"] as const;

export const chapterSchema = z.strictObject({
  title: z.string().min(1),
  place: z.string().min(1),
  period: z.string().min(1),
  order: z.number().int().positive(),
  scene: z.enum(sceneNames),
  captions: z.array(z.string().min(1).max(120)).min(1).max(3),
});

export const profileSchema = z.strictObject({
  name: z.string().min(1),
  headline: z.string().min(1),
  location: z.string().min(1),
  contact: z.strictObject({
    email: z.email(),
    linkedin: httpsLinkSchema,
    github: httpsLinkSchema,
  }),
  education: z.array(
    z.strictObject({
      degree: z.string().min(1),
      institution: z.string().min(1),
      status: z.string().min(1).optional(),
      start: monthSchema,
      end: monthSchema,
    }),
  ),
  certifications: z.array(
    z.strictObject({ name: z.string().min(1), issuer: z.string().min(1).optional() }),
  ),
  languages: z.array(z.strictObject({ name: z.string().min(1), level: z.string().min(1) })),
});

export type StackMetadata = z.infer<typeof stackSchema>;
export type ProjectMetadata = z.infer<typeof projectSchema>;
export type ExperienceMetadata = z.infer<typeof experienceSchema>;
export type PositionMetadata = z.infer<typeof positionSchema>;
export type WorkMode = (typeof workModes)[number];
export type ProfileMetadata = z.infer<typeof profileSchema>;
export type ChapterMetadata = z.infer<typeof chapterSchema>;
export type SceneName = (typeof sceneNames)[number];
