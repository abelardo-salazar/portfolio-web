import { siteConfig } from "@/config/site";
import { getProjects } from "@/sanity/lib/api";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;
  const locales = ["es", "en"];
  const staticPaths = ["", "/projects"];

  let projectSlugs: string[] = [];
  try {
    const projects = await getProjects();
    projectSlugs = projects.map((project) => project.slug);
  } catch (err) {
    console.error("Sitemap: failed to fetch projects from Sanity:", err);
  }

  const staticEntries = locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
  );

  const projectEntries = locales.flatMap((locale) =>
    projectSlugs.map((slug) => ({
      url: `${baseUrl}/${locale}/projects/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  );

  return [...staticEntries, ...projectEntries];
}
