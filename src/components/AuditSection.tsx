"use client";

import Link from "next/link";
import { useState } from "react";
import type { Group } from "@/lib/services";
import { Icon, type IconName } from "./Icon";

// The route to certification, in order. Every other service in the group is an audit.
const path = ["iso-iec-assessment", "iso-documentation", "iso-training", "certification-support"];
const standards = ["ISO 9001", "ISO 14001", "ISO 45001", "ISO 13485", "ISO 22716", "ISO 17025", "SA 8000", "SMETA", "BSCI", "WRAP", "RBA"];
const icons: IconName[] = ["search", "chart", "gear", "shield", "box", "list", "check", "list", "globe"];

export function AuditSection({ group, preview = false }: { group: Group; preview?: boolean }) {
  const audits = group.services.filter((s) => !path.includes(s.slug));
  const [all, setAll] = useState(false); // phones only; wider screens show every audit
  const steps = path.map((slug) => group.services.find((s) => s.slug === slug)!);

  return (
    <>
      <ul id="audit-list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {audits.map((s, i) => (
          <li key={s.slug} data-reveal style={{ "--delay": `${(i % 3) * 0.1}s` } as React.CSSProperties} className={(preview || !all) && i >= 3 ? "max-sm:hidden" : undefined}>
            <Link href={`/${group.slug}/${s.slug}`} className="group panel flex h-full items-start gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ice text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name={icons[i % icons.length]} />
              </span>
              <span className="grow">
                <span className="block text-lg leading-snug font-semibold group-hover:text-brand">{s.name}</span>
                <span className="mt-1 block text-sm text-navy/65">{s.summary}</span>
              </span>
              <Icon name="arrow" className="size-4 text-brand" />
            </Link>
          </li>
        ))}
      </ul>
      {!preview && (
      <button
        type="button"
        aria-expanded={all}
        aria-controls="audit-list"
        onClick={() => setAll(!all)}
        className="btn mt-5 w-full border border-brand bg-white text-brand sm:hidden"
      >
        {all ? "Show less" : `See more (${audits.length - 3})`}
      </button>
      )}

      <div data-reveal="zoom" className="mt-10 rounded-[2rem] max-sm:mx-[calc(50%-50vw)] max-sm:rounded-none max-sm:px-4 max-sm:py-10 bg-[radial-gradient(120%_140%_at_80%_0%,#0f6f9f,#0b3a5c_50%,#08263b)] p-5 text-white sm:p-10">
        <h3 className="display text-xl sm:text-3xl">Getting ISO certified, step by step</h3>
        <ol className="mt-4 grid grid-cols-2 gap-2.5 lg:mt-8 lg:grid-cols-4 lg:gap-0">
          {steps.map((s, i) => (
            <li key={s.slug} className="relative rounded-2xl border border-white/15 bg-white/5 p-3.5 lg:border-0 lg:bg-transparent lg:p-0">
              {/* Connector to the next step, desktop only; smaller screens use a 2 by 2 grid. */}
              {i < steps.length - 1 && <span aria-hidden className="absolute top-6 right-0 left-12 hidden h-px bg-white/25 lg:block" />}
              <span aria-hidden className="display grid size-8 place-items-center rounded-full bg-brand text-sm ring-4 ring-white/10 lg:size-12 lg:text-lg">
                {i + 1}
              </span>
              <Link href={`/${group.slug}/${s.slug}`} className="group mt-3 block after:absolute after:inset-0 lg:mt-5 lg:pr-6 lg:after:hidden">
                <span className="block text-sm leading-snug font-semibold underline-offset-4 group-hover:underline lg:text-xl">{s.name}</span>
                <span className="mt-1 hidden text-white/70 lg:block">{s.summary}</span>
              </Link>
            </li>
          ))}
        </ol>
        <ul aria-label="Standards we audit and prepare for" className="mt-4 flex gap-2 overflow-x-auto border-t border-white/15 pt-4 pb-1 sm:flex-wrap lg:mt-10 lg:pt-6">
          {standards.map((s) => (
            <li key={s} className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm">{s}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
