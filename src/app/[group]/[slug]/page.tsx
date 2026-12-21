import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { DetailLayout } from "@/components/DetailLayout";
import { Icon, type IconName } from "@/components/Icon";
import { pageMeta, serviceLd } from "@/lib/seo";
import { details } from "@/lib/details";
import { getGroup, groups } from "@/lib/services";

// Three short points under each service, by group.
const points: Record<string, { icon: IconName; title: string; text: string }[]> = {
  inspection: [
    { icon: "shield", title: "Impartial", text: "Third-party service" },
    { icon: "list", title: "Detailed reports", text: "With pictures" },
    { icon: "check", title: "Custom checklists", text: "Matched to your product" },
  ],
  audit: [
    { icon: "check", title: "Accurate", text: "Assessments" },
    { icon: "shield", title: "Global standards", text: "Compliance" },
    { icon: "chart", title: "Enhanced", text: "Quality assurance" },
  ],
  "it-solutions": [
    { icon: "shield", title: "One team", text: "Accountable to you" },
    { icon: "code", title: "Built to fit", text: "Your business" },
    { icon: "gear", title: "Ongoing", text: "Support and maintenance" },
  ],
};

export const dynamicParams = false;
export const generateStaticParams = () =>
  groups.flatMap((g) => g.services.map((s) => ({ group: g.slug, slug: s.slug })));

async function find(params: PageProps<"/[group]/[slug]">["params"]) {
  const { group, slug } = await params;
  const g = getGroup(group);
  const s = g?.services.find((x) => x.slug === slug);
  return g && s ? { g, s } : null;
}

export async function generateMetadata({ params }: PageProps<"/[group]/[slug]">): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { g, s } = found;
  return pageMeta(
    s.name,
    `${s.summary} ${g.title} by Deen Inspections Pvt. Ltd., Thrissur, Kerala.`,
    `/${g.slug}/${s.slug}`,
    (s.image ?? g.image).src,
  );
}

export default async function ServicePage({ params }: PageProps<"/[group]/[slug]">) {
  const found = await find(params);
  if (!found) notFound();
  const { g, s } = found;
  const d = details[s.slug];

  const image = s.image ?? g.image;
  const card = "rounded-3xl border border-white bg-white/85 shadow-xl shadow-brand/10";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd(s.name, s.summary, `/${g.slug}/${s.slug}`)) }} />
      <DetailLayout
        parent={{ href: `/${g.slug}`, label: g.name }}
        heading={g.title}
        menu={g.services.map((x) => ({ href: `/${g.slug}/${x.slug}`, label: x.name }))}
        current={`/${g.slug}/${s.slug}`}
        title={s.name}
        summary={s.summary}
        points={points[g.slug]}
        art={
          /* Photo sits behind the right side and fades into the card. */
          <div className="absolute inset-y-0 right-0 -z-10 hidden w-3/5 md:block [mask-image:linear-gradient(90deg,transparent,#000_45%)]">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1707px) 32vw, 540px" className="object-cover" />
          </div>
        }
      >
              <div className={`space-y-4 p-6 leading-8 sm:p-8 sm:text-lg ${card}`}>
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <>
                    <h2 className="display pt-2 text-2xl">{s.listTitle}</h2>
                    <ul className="grid gap-3 text-base leading-6 sm:grid-cols-2">
                      {s.list.map((item) => (
                        <li key={item} className="flex items-center gap-3 rounded-2xl bg-ice p-4 font-medium">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-white">
                            <Icon name="check" className="size-4" />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <section className={`p-6 sm:p-8 ${card}`}>
                <h2 className="display text-2xl">When you need it</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {d.when.map((item) => (
                    <li key={item} className="flex items-center gap-3 rounded-2xl bg-ice p-4 font-medium">
                      <Icon name="check" className="size-4 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className={`p-6 sm:p-8 ${card}`}>
                <h2 className="display text-2xl">How it works</h2>
                <ol className="mt-4 space-y-4">
                  {d.steps.map((item, i) => (
                    <li key={item} className="flex items-center gap-4">
                      <span aria-hidden className="display grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white">{i + 1}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </section>

              <section className={`p-6 sm:p-8 ${card}`}>
                <h2 className="display text-2xl">What you get</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {d.receive.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                        <Icon name="check" className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
      </DetailLayout>
      <CtaBand service={s.name} bright />
    </>
  );
}
