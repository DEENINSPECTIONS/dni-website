import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly") => ({
    url: `${site.url}${path}`, lastModified, changeFrequency, priority,
  });
  return [
    entry("", 1, "weekly"),
    entry("/about", 0.6, "monthly"),
    entry("/contact", 0.7, "monthly"),
    ...groups.flatMap((g) => g.services.map((s) => entry(`/${g.slug}/${s.slug}`, 0.8, "monthly"))),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 0.7, "monthly")),
  ];
}
