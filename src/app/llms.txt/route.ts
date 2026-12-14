import { industries } from "@/lib/industries";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// A plain-text guide to the site for AI assistants (https://llmstxt.org), built from the same data as the pages.
export function GET() {
  const link = (name: string, path: string, note: string) => `- [${name}](${site.url}${path}): ${note}`;
  const { street, city, postal, region, country } = site.address;
  const text = [
    `# ${site.name} (${site.short})`,
    "",
    "> Third-party quality inspection, factory audits, ISO/IEC consultancy and IT solutions across India and Asia, from Thrissur, Kerala.",
    "",
    ...groups.flatMap((g) => [`## ${g.title}`, "", ...g.services.map((s) => link(s.name, `/${g.slug}/${s.slug}`, s.summary)), ""]),
    "## Industries we serve",
    "",
    ...industries.map((i) => link(i.name, `/industries/${i.slug}`, i.summary)),
    "",
    "## Company",
    "",
    link("About", "/about", `Who we are: ${site.name}`),
    link("Contact", "/contact", "Send an enquiry."),
    "",
    "## Contact details",
    "",
    `- Email: ${site.email}`,
    `- Phone: ${site.phone}`,
    `- Address: ${street}, ${city} ${postal}, ${region}, ${country}`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
