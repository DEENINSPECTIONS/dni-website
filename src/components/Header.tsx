"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { industries } from "@/lib/industries";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

// Every header item that opens a list of links.
const menus = [
  ...groups.map((g) => ({
    key: g.slug,
    name: g.name,
    href: `/${g.slug}`,
    items: g.services.map((s) => ({ href: `/${g.slug}/${s.slug}`, label: s.name })),
  })),
  {
    key: "industries",
    name: "Industries",
    href: "/industries",
    items: industries.map((i) => ({ href: `/industries/${i.slug}`, label: i.name })),
  },
];

const pages = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setMenu(null);
    (document.activeElement as HTMLElement | null)?.blur();
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => path === href || path.startsWith(`${href}/`);
  const linkCls = (href: string) =>
    `border-b-2 py-2 font-medium ${current(href) ? "border-brand" : "border-transparent hover:border-brand/40"}`;

  return (
    <>
    {/* Contact strip. It scrolls away; only the menu bar below stays put. */}
    <div className="hidden bg-[#eef6ff] text-sm text-navy/75 lg:block">
      <div className="wrap flex h-10 items-center justify-between px-5">
        <p>{site.address.city}, {site.address.region}, {site.address.country}</p>
        <p className="flex gap-6">
          <a href={site.tel} className="flex items-center gap-2 hover:text-brand"><Icon name="phone" className="size-4" />{site.phone}</a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-brand"><Icon name="mail" className="size-4" />{site.email}</a>
        </p>
      </div>
    </div>
    <header className="sticky top-0 z-50 h-24 pt-3">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-4 rounded-full border border-navy/5 bg-white pr-3 pl-5 shadow-lg shadow-brand/10">
        <Link href="/" onClick={close} aria-label="Deen Inspections Pvt. Ltd. home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-4 text-[0.95rem] lg:flex xl:gap-7">
          {menus.map((m) => (
            <div
              key={m.key}
              className="relative flex items-center"
              onMouseEnter={() => setMenu(m.key)}
              onMouseLeave={() => setMenu(null)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(null)}
            >
              <Link href={m.href} onClick={close} className={linkCls(m.href)}>
                {m.name}
              </Link>
              <button
                type="button"
                className="px-1 py-2"
                aria-expanded={menu === m.key}
                aria-label={`Show ${m.name} list`}
                onClick={() => setMenu(menu === m.key ? null : m.key)}
              >
                <svg viewBox="0 0 12 12" aria-hidden className={`size-3 transition-transform ${menu === m.key ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
                </svg>
              </button>
              {menu === m.key && (
                <div className={`absolute top-full pt-3 ${m.items.length > 14 ? "left-1/2 -translate-x-1/2" : "-left-5"}`}>
                  <ul
                    className={`drop panel max-h-[70vh] overflow-y-auto py-3 shadow-2xl ${m.items.length > 8 ? "grid w-[34rem] grid-cols-2" : "w-72"}`}
                  >
                    {m.items.map((item) => (
                      <li key={item.href}>
                        <Link href={item.href} onClick={close} className="block px-5 py-2 text-sm hover:bg-ice hover:text-brand">{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          {pages.map((p) => (
            <Link key={p.href} href={p.href} onClick={close} className={linkCls(p.href)}>
              {p.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact#enquiry" onClick={close} className="btn btn-blue hidden sm:inline-flex">
            Enquire now <Icon name="arrow" className="size-4" />
          </Link>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full border border-navy/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {/* Three lines that fold into a cross. */}
            <span aria-hidden className="relative block h-3.5 w-5">
              <span className={`absolute left-0 h-0.5 w-full rounded-full bg-navy transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute top-1.5 left-0 h-0.5 w-full rounded-full bg-navy transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-0.5 w-full rounded-full bg-navy transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="drop absolute inset-x-0 top-full h-[calc(100dvh-6rem)] overflow-y-auto bg-navy pb-32 text-white lg:hidden"
        >
          <div className="wrap py-6">
            {groups.map((g) => (
              <details key={g.slug} className="group border-b border-white/15" open={current(`/${g.slug}`)}>
                <summary className="flex cursor-pointer list-none justify-between py-3 text-base font-medium">
                  {g.name}
                  <span aria-hidden className="transition-transform group-open:rotate-45">+</span>
                </summary>
                <ul className="pb-4">
                  {g.services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/${g.slug}/${s.slug}`} onClick={close} className="block py-1.5 text-sm text-white/85">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            {[{ href: "/industries", label: "Industries" }, ...pages].map((p) => (
              <Link key={p.href} href={p.href} onClick={close} className="block border-b border-white/15 py-3 text-base font-medium">
                {p.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
    </>
  );
}
