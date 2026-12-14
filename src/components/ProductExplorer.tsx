"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { industries } from "@/lib/industries";
import { Icon } from "./Icon";
import { ProductArt } from "./ProductArt";

const auditOnly = ["medical", "cosmetics"];

const groups: Record<string, string[]> = {
  "Hard goods": ["furniture", "bicycles", "machinery", "tyres"],
  Electrical: ["household-appliances", "consumer-electronics", "lighting", "electrical-tools"],
  Softlines: ["textiles", "footwear", "bags"],
  Toys: ["toys", "pet-toys"],
  Telecom: ["telecom", "fibre-optic-cable"],
  "Health and beauty": ["medical", "cosmetics"],
};

export function ProductExplorer() {
  const [group, setGroup] = useState("All");
  const [query, setQuery] = useState("");
  const dialogs = useRef<Record<string, HTMLDialogElement | null>>({});

  const q = query.trim().toLowerCase();
  const matches = industries.filter(
    (i) => (group === "All" || groups[group].includes(i.slug)) && [i.name, ...i.tests].some((t) => t.toLowerCase().includes(q)),
  );

  const open = (slug: string) => {
    const d = dialogs.current[slug];
    if (d && !d.open) d.showModal();
  };

  // Lets /industries#toys open that category.
  useEffect(() => {
    const sync = () => open(location.hash.slice(1));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-wrap" role="group" aria-label="Product group">
          {["All", ...Object.keys(groups)].map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${group === g ? "bg-navy text-white" : "bg-ice hover:bg-sky"}`}
            >
              {g}
            </button>
          ))}
        </div>
        <label className="flex shrink-0 items-center gap-3 rounded-full border border-navy/15 px-4 focus-within:border-brand lg:w-72">
          <Icon name="search" className="size-5 text-brand" />
          <span className="sr-only">Search a product or test</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search, e.g. zipper" className="min-h-11 w-full bg-transparent outline-none" />
        </label>
      </div>

      <p aria-live="polite" className={matches.length ? "sr-only" : "mt-12 text-center text-lg text-navy/70"}>
        {matches.length ? `${matches.length} categories shown` : "Nothing matches. Try another word, or ask us about your product."}
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {matches.map((i) => (
          <li key={i.slug}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(i.slug)}
              className="group flex h-full w-full items-center gap-4 rounded-3xl border border-navy/10 bg-white p-4 text-left transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-xl hover:shadow-brand/15 sm:flex-col sm:items-stretch sm:gap-0 sm:p-6"
            >
              <span className="flex shrink-0 items-start justify-between">
                <span className="grid size-14 place-items-center rounded-2xl bg-ice text-brand transition-colors group-hover:bg-brand group-hover:text-white sm:size-16">
                  <ProductArt slug={i.slug} className="size-9 sm:size-10" />
                </span>
                <span className="hidden h-fit rounded-full bg-ice px-3 py-1 text-xs font-medium text-brand sm:block">
                  {i.tests.length} {auditOnly.includes(i.slug) ? "standards" : "checks"}
                </span>
              </span>
              <span className="min-w-0 grow">
                <span className="block text-lg leading-snug font-semibold sm:mt-5 sm:text-xl">{i.name}</span>
                <span className="mt-2 line-clamp-3 text-navy/65 max-sm:hidden">{i.summary}</span>
                <span className="block text-sm text-navy/60 sm:hidden">
                  {i.tests.length} {auditOnly.includes(i.slug) ? "standards" : "checks"}
                </span>
              </span>
              <span className="flex shrink-0 items-center justify-between font-medium text-brand sm:mt-5 sm:border-t sm:border-navy/10 sm:pt-4">
                <span className="hidden sm:inline">View details</span>
                <Icon name="arrow" className="size-5" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* One panel per category, all in the page so search engines can read the tests. */}
      {industries.map((i) => (
        <dialog
          key={i.slug}
          ref={(el) => {
            dialogs.current[i.slug] = el;
          }}
          aria-labelledby={`${i.slug}-title`}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          onClose={() => history.replaceState(null, "", location.pathname)}
          className="sheet fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none rounded-t-3xl bg-white p-0 text-navy backdrop:bg-navy/60 sm:top-0 sm:right-0 sm:left-auto sm:h-dvh sm:max-h-none sm:w-[30rem] sm:rounded-none sm:rounded-l-3xl"
        >
          <div className="flex min-h-full flex-col">
            <div className="bg-navy p-6 text-white sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-16 place-items-center rounded-2xl bg-brand">
                  <ProductArt slug={i.slug} className="size-10" />
                </span>
                <button type="button" aria-label="Close" onClick={() => dialogs.current[i.slug]?.close()} className="grid size-11 place-items-center rounded-full border border-white/25 text-2xl leading-none hover:bg-white hover:text-navy">
                  ×
                </button>
              </div>
              <h2 id={`${i.slug}-title`} className="display mt-5 text-2xl sm:text-3xl">{i.name}</h2>
              <p className="mt-3 text-white/75">{i.summary}</p>
            </div>
            <div className="grow p-6 sm:p-8">
              <h3 className="font-semibold">{auditOnly.includes(i.slug) ? "Standards we audit" : "What we test and check"}</h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4">
                {i.tests.map((test) => (
                  <li key={test} className="flex gap-2 border-b border-navy/10 py-2.5 text-sm">
                    <Icon name="check" className="mt-0.5 size-4 text-brand" />
                    {test}
                  </li>
                ))}
              </ul>
            </div>
            <div className="sticky bottom-0 border-t border-navy/10 bg-white p-4 sm:px-8">
              <Link href="/contact#enquiry" className="btn w-full bg-brand text-white hover:bg-cobalt">
                Enquire now <Icon name="arrow" className="size-4" />
              </Link>
            </div>
          </div>
        </dialog>
      ))}
    </>
  );
}
