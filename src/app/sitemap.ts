import type { MetadataRoute } from "next";
import { listSlugs } from "@/lib/content/loader";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await listSlugs("projects");
  return [
    { url: siteUrl, priority: 1 },
    ...slugs.map((slug) => ({ url: `${siteUrl}/projects/${slug}`, priority: 0.8 })),
  ];
}
