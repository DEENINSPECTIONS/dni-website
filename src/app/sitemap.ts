import type { MetadataRoute } from "next";
import { industries } from "@/lib/industries";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/contact",
    ...industries.map((i) => `/industries/${i.slug}`),
    ...groups.flatMap((g) => g.services.map((s) => `/${g.slug}/${s.slug}`)),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
