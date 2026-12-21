import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { DetailLayout } from "@/components/DetailLayout";
import { pageMeta, serviceLd } from "@/lib/seo";
import { Icon, type IconName } from "@/components/Icon";
import { industries } from "@/lib/industries";

// These categories are covered by factory audits, not product inspection.
const auditOnly = ["medical", "cosmetics"];

const points: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Impartial", text: "Third-party service" },
  { icon: "list", title: "Detailed reports", text: "With pictures" },
  { icon: "check", title: "Custom checklists", text: "Matched to your product" },
];

export const dynamicParams = false;
export const generateStaticParams = () => industries.map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return pageMeta(i.name, i.summary, `/industries/${i.slug}`, `/images/industries/${i.slug}.jpg`);
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  if (!i) notFound();
  const card = "rounded-3xl border border-white bg-white/85 shadow-xl shadow-brand/10";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd(`${i.name} inspection and audit`, i.summary, `/industries/${i.slug}`)) }} />
      <DetailLayout
        parent={{ href: "/industries", label: "Industries" }}
        heading="Industries we serve"
        menu={industries.map((x) => ({ href: `/industries/${x.slug}`, label: x.name }))}
        current={`/industries/${i.slug}`}
        title={i.name}
        summary={i.summary}
        points={points}
        art={
          <div className="absolute inset-y-0 right-0 -z-10 hidden w-3/5 md:block [mask-image:linear-gradient(90deg,transparent,#000_45%)]">
            <Image src={`/images/industries/${i.slug}.jpg`} alt="" fill priority sizes="(min-width: 1707px) 32vw, 540px" className="object-cover" />
          </div>
        }
      >
        <div className={`p-6 sm:p-8 ${card}`}>
          <p className="leading-8 sm:text-lg">
            Our engineers customize the product checklist for each order, adding specific tests to meet your quality requirements.
          </p>
          <h2 className="display pt-6 text-2xl">{auditOnly.includes(i.slug) ? "Standards we audit" : "What we test and check"}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {i.tests.map((test) => (
              <li key={test} className="flex items-center gap-3 rounded-2xl bg-ice p-4 font-medium">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon name="check" className="size-4" />
                </span>
                {test}
              </li>
            ))}
          </ul>
        </div>
      </DetailLayout>
      <CtaBand service={i.name} bright />
    </>
  );
}
