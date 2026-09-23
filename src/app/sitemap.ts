import type { MetadataRoute } from "next";
import { notes, projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/work", "/capabilities", "/about", "/thinking", "/start"].map(
    (path) => ({
      url: `${site.url}${path}`,
      lastModified: now,
    }),
  );
  const work = projects.map((project) => ({
    url: `${site.url}/work/${project.slug}`,
    lastModified: now,
  }));
  const thinking = notes.map((note) => ({
    url: `${site.url}/thinking/${note.slug}`,
    lastModified: now,
  }));
  return [...staticRoutes, ...work, ...thinking];
}
