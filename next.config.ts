import type { NextConfig } from "next";

// Old site URLs keep working (and keep their search ranking).
const legacy: [string, string][] = [
  ["/index.html", "/"],
  ["/profile.html", "/about"],
  ["/inspection.html", "/inspection/pre-production-inspection"],
  ["/audit.html", "/audit/factory-and-supplier-audits"],
  ["/inspection-product.html", "/industries/furniture"],
  ["/contact.html", "/contact"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // One address only: dni.world goes to www.dni.world.
      { source: "/:path*", has: [{ type: "host", value: "dni.world" }], destination: "https://www.dni.world/:path*", permanent: true },
      { source: "/llm.txt", destination: "/llms.txt", permanent: true },
      // There are no group overview pages; each menu link opens the group's first service.
      { source: "/industries", destination: "/industries/furniture", permanent: false },
      { source: "/inspection", destination: "/inspection/pre-production-inspection", permanent: false },
      { source: "/audit", destination: "/audit/factory-and-supplier-audits", permanent: false },
      { source: "/it-solutions", destination: "/it-solutions/software-development", permanent: false },
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
