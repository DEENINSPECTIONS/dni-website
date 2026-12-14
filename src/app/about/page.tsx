import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Eyebrow } from "@/components/Eyebrow";
import { Hero } from "@/components/Hero";
import { Icon, type IconName } from "@/components/Icon";
import { countries, flagCodes } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: "Over a decade of inspection and factory audit experience across Asia and the MENA region. Meet Deen Inspections Pvt. Ltd. of Thrissur, Kerala.",
  alternates: { canonical: "/about" },
};

const disciplines: { icon: IconName; name: string }[] = [
  { icon: "gear", name: "Electrical" },
  { icon: "code", name: "Electronics" },
  { icon: "chart", name: "Information technology" },
  { icon: "box", name: "Furniture and sanitary ware" },
  { icon: "list", name: "Textiles and garments" },
  { icon: "shield", name: "Medical equipment" },
  { icon: "check", name: "Cosmetics" },
];

const gains = [
  ["Sustainability", "Manage it with a clear view of your facilities, processes and systems."],
  ["Supply network relationships", "Deal with suppliers on the basis of documented findings."],
  ["Brand reputation", "Pinpoint inconsistencies, weaknesses and risks before your customers do."],
  ["Regulatory requirements", "Reports that demonstrate Good Manufacturing Practice (GMP) compliance."],
];

const values = [
  "We demand the highest ethics and integrity from our professionals.",
  "We operate using sound scientific principles.",
  "We respect and care for each other.",
  "We promote personal and professional growth.",
  "We foster innovation and creativity.",
  "We demonstrate social and environmental responsibility.",
  "We are committed to winning and being the best.",
];

const delay = (n: number) => ({ "--delay": `${n * 0.08}s` }) as React.CSSProperties;

export default function About() {
  return (
    <>
      <Hero
        badgeText="About Deen Inspections Pvt. Ltd."
        title={<>The buyer&apos;s eyes <span className="text-brand">on the factory floor</span></>}
        lead="Over the past decade the Deen Inspection team has proven outstanding experience in inspection and factory audit across Asia and the MENA region."
        image={{ src: "/images/stock/hero-about.jpg", alt: "Inspector with a report walking across shipping containers" }}
      />

      <section className="wrap grid gap-10 py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:py-24">
        <div data-reveal="left" className="self-start lg:sticky lg:top-32">
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="display text-3xl sm:text-5xl">We work <span className="text-brand">for you,</span> not your supplier</h2>
        </div>
        <div data-reveal="right" className="space-y-5 text-lg leading-8 text-navy/75">
          <p className="text-xl leading-9 text-navy sm:text-2xl sm:leading-10">
            We offer impartial third-party quality inspection and factory audit, with more than 100 qualified inspectors at many locations around the world.
          </p>
          <p>Our audit reports fulfil regulatory requirements and demonstrate the Good Manufacturing Practice (GMP) compliance of audited suppliers. Global supply chains are increasingly complex and involve many different parties, such as raw material suppliers, manufacturers, logistics providers and national regulatory bodies.</p>
          <p>We have worked with foreign manufacturing companies producing home appliances who imported goods from the Far East, especially China, as Complete Knock Down (CKD) and Semi Knock Down (SKD) materials.</p>
          <p>We consider that only through excellence and uncompromising commitment to our customers&apos; needs can we fulfil our task. We pride ourselves on our promise, service and principles.</p>
        </div>
      </section>

      <section className="mist py-16 lg:py-24">
        <div className="wrap">
          <div data-reveal className="mb-10 max-w-2xl">
            <Eyebrow>Our expertise</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">Qualified in <span className="text-brand">what you import</span></h2>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {disciplines.map((d, i) => (
              <li key={d.name} data-reveal="zoom" style={delay(i % 4)} className="panel flex flex-col items-start gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand"><Icon name={d.icon} /></span>
                <span className="leading-snug font-semibold">{d.name}</span>
              </li>
            ))}
            <li data-reveal="zoom" style={delay(3)}>
              <Link href="/industries" className="flex h-full min-h-24 items-center justify-between gap-3 rounded-3xl btn-blue p-5 font-semibold">
                All industries <Icon name="arrow" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <div data-reveal>
            <Eyebrow>Advantages</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">What our assessments <span className="text-brand">give you</span></h2>
          </div>
          <ul className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
            {gains.map(([title, text], i) => (
              <li key={title} data-reveal="left" style={delay(i)} className="flex gap-4 py-5">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white"><Icon name="check" className="size-4" /></span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-navy/65">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="right" className="relative pb-16 sm:pb-24">
          <Image src="/images/stock/aisle.jpg" alt="Long warehouse aisle with racked cartons" width={600} height={376} sizes="(min-width: 1707px) 28vw, (min-width: 1024px) 470px, 80vw" className="h-auto w-4/5 rounded-3xl" />
          <Image src="/images/stock/pre-shipment.jpg" alt="A team checking stacked cartons in a warehouse" width={600} height={376} sizes="(min-width: 1707px) 23vw, (min-width: 1024px) 390px, 66vw" className="absolute right-0 bottom-0 h-auto w-2/3 rounded-3xl border-[6px] border-white shadow-xl shadow-brand/15" />
        </div>
      </section>

      <section className="mist py-16 lg:py-24">
        <div className="wrap">
          <div data-reveal className="mx-auto mb-10 max-w-2xl text-center">
            <Eyebrow>Our values</Eyebrow>
            <h2 className="display text-3xl sm:text-5xl">Seven values guide our <span className="text-brand">decisions and behaviour</span></h2>
          </div>
          <ol className="flex flex-wrap justify-center gap-4">
            {values.map((v, i) => (
              <li key={v} data-reveal style={delay(i % 4)} className="panel flex w-full items-center gap-4 p-5 sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] lg:flex-col lg:items-start">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand/10 text-lg font-semibold text-brand">{i + 1}</span>
                <p className="leading-7">{v}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20 lg:pt-24">
        <div data-reveal="left">
          <Eyebrow>Our reach</Eyebrow>
          <h2 className="display text-3xl sm:text-5xl">Where we <span className="text-brand">inspect and audit</span></h2>
          <p className="mt-5 text-lg text-navy/70">Our inspectors work in these countries and more.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 self-center sm:grid-cols-3">
          {countries.map((c, i) => (
            <li key={c} data-reveal style={delay(i % 3)} className="flex items-center gap-3 rounded-full bg-white py-2.5 pr-3 pl-3 font-medium shadow-md shadow-brand/10">
              <Image src={`/flags/${flagCodes[c]}.svg`} alt="" width={24} height={24} unoptimized className="size-6 shrink-0 rounded-full object-cover ring-1 ring-navy/10" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      <CtaBand bright />
    </>
  );
}
