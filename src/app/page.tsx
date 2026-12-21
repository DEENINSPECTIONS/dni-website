import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AuditSection } from "@/components/AuditSection";
import { CtaBand } from "@/components/CtaBand";
import { Eyebrow } from "@/components/Eyebrow";
import { Hero } from "@/components/Hero";
import { Icon } from "@/components/Icon";
import { ItSolutions } from "@/components/ItSolutions";
import { IndustryGroups } from "@/components/IndustryGroups";
import { Reach } from "@/components/Reach";
import { StageGrid } from "@/components/StageGrid";
import { ViewMore } from "@/components/ViewMore";
import { WhyChoose } from "@/components/WhyChoose";
import { getGroup } from "@/lib/services";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const inspection = getGroup("inspection")!;
const audit = getGroup("audit")!;
const it = getGroup("it-solutions")!;

export default function Home() {
  return (
    <>
      <Hero />
      <Reach />

      <section className="wrap grid items-center gap-14 pt-6 pb-20 lg:grid-cols-2 lg:pt-8 lg:pb-28">
        <div data-reveal="left" className="relative pb-24 sm:pb-32">
          <Image src="/images/stock/during-production.jpg" alt="Racks of assembled heat guns on a factory floor" width={600} height={376} sizes="(min-width: 1707px) 25vw, (min-width: 1024px) 420px, 75vw" className="h-auto w-3/4 rounded-3xl" />
          <Image src="/images/stock/container-loading.jpg" alt="Forklift operator loading goods at a warehouse dock" width={600} height={376} sizes="(min-width: 1707px) 25vw, (min-width: 1024px) 420px, 75vw" className="absolute right-0 bottom-0 h-auto w-3/4 rounded-3xl border-[6px] border-white shadow-xl shadow-brand/15" />
        </div>
        <div data-reveal="right">
          <Eyebrow>About us</Eyebrow>
          <h2 className="display text-3xl sm:text-5xl">Specialists in what you <span className="text-brand">actually import</span></h2>
          <p className="mt-5 text-lg text-navy/70">
            Our auditors and inspectors are qualified in electrical, electronics, information technology, hard goods, textiles and garments, medical equipment, cosmetics and more.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-6">
            <ul className="space-y-3 font-medium">
              {["Impartial third-party service", "Detailed reports with pictures", "Checklists customized to your product"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid size-6 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="size-3.5" /></span>
                  {t}
                </li>
              ))}
            </ul>
            <p className="flex w-full items-center justify-center gap-4 rounded-3xl bg-brand px-7 py-5 text-white sm:block sm:w-auto sm:bg-ice sm:py-4 sm:text-center sm:text-navy">
              <span data-count className="display block text-5xl tabular-nums sm:text-brand">100+</span>
              <span className="text-lg font-medium sm:text-sm sm:font-normal sm:text-navy/60">Inspectors</span>
            </p>
          </div>
          <Link href="/about" className="btn btn-blue mt-8">Learn more <Icon name="arrow" className="size-4" /></Link>
        </div>
      </section>

      <section className="mist py-20 lg:py-24">
        <div className="wrap">
          <div data-reveal className="mb-10 text-center">
            <Eyebrow>Inspection services</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">From raw material to <span className="text-brand">sealed container</span></h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-navy/70">Checks that follow your order through the factory.</p>
          </div>
          <StageGrid stages={inspection.services} preview />
          <ViewMore href="/inspection">View all {inspection.services.length} inspection services</ViewMore>
        </div>
      </section>

      <WhyChoose />

      <section className="mist py-20 lg:py-24">
        <div className="wrap">
          <div data-reveal className="mb-10 text-center">
            <Eyebrow>Audit and ISO/IEC</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">Know a factory <span className="text-brand">before you rely on it</span></h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-navy/70">{audit.intro[1]}</p>
          </div>
          <AuditSection group={audit} preview />
          <ViewMore href="/audit">View all {audit.services.length} audit and ISO services</ViewMore>
        </div>
      </section>

      <section className="wrap py-20 lg:py-24">
        <div data-reveal className="mb-10 text-center">
          <Eyebrow>Industries we serve</Eyebrow>
          <h2 className="display text-3xl sm:text-5xl">What we <span className="text-brand">inspect</span></h2>
        </div>
        <IndustryGroups limit={11} />
      </section>

      <section className="mist py-20 lg:py-24">
        <div className="wrap">
          <div data-reveal className="mb-10 text-center">
            <Eyebrow>IT solutions</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">{it.intro[0]}</h2>
          </div>
          <ItSolutions group={it} preview />
          <ViewMore href="/it-solutions">View all IT solutions</ViewMore>
        </div>
      </section>

      <CtaBand bright />
    </>
  );
}
