import { describe, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { listSlugs } from "@/lib/content/loader";
import { siteUrl } from "@/lib/site";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

describe("seo", () => {
  it("lets crawlers in and points them to the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: `${siteUrl}/sitemap.xml`,
    });
  });

  it("lists the home page and every project page", async () => {
    const urls = (await sitemap()).map((entry) => entry.url);
    const slugs = await listSlugs("projects");
    expect(urls[0]).toBe(siteUrl);
    expect(urls).toHaveLength(slugs.length + 1);
    expect(urls).toContain(`${siteUrl}/projects/wild-music`);
  });
});
