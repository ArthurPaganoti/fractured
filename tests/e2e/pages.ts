import { readdirSync } from "node:fs";
import path from "node:path";

export const projectSlugs = readdirSync(path.join(__dirname, "../../src/content/projects"))
  .filter((fileName) => fileName.endsWith(".mdx"))
  .map((fileName) => path.basename(fileName, ".mdx"));

export const pagePaths = ["/", ...projectSlugs.map((slug) => `/projects/${slug}`)];
