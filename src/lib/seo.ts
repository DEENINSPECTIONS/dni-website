import type { Metadata } from "next";
import { site } from "@/lib/site";

const image = "/images/stock/inspection.jpg";

/** Page metadata with matching Open Graph and Twitter cards, so shared links show the right title and text. */
export function pageMeta(title: string, description: string, path: string, img = image): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: "en_IN", images: img },
    twitter: { card: "summary_large_image", title, description, images: img },
  };
}

/** schema.org Service entry for a service or industry page. */
export function serviceLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#org` },
    areaServed: ["India", "Asia", "Middle East and North Africa"],
  };
}
