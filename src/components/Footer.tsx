import Link from "next/link";
import { groups } from "@/lib/services";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="rounded-t-[2rem] bg-navy pt-16 pb-28 text-white md:pb-10">
      <div className="wrap grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.4fr_1fr]">
        <div>
          <Logo light />
          <address className="mt-6 text-sm leading-7 text-white/80 not-italic">
            {site.address.street}
            <br />
            {site.address.city} {site.address.postal}, {site.address.region}, {site.address.country}
            <br />
            <a href={site.tel} className="underline underline-offset-4">{site.phone}</a>
            <br />
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
          </address>
        </div>
        {groups.map((g) => (
          <nav key={g.slug} aria-label={g.title}>
            <Link href={`/${g.slug}`} className="font-bold hover:text-sky">{g.name}</Link>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {g.services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${g.slug}/${s.slug}`} className="hover:text-white">{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="wrap mt-16 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="flex gap-6 md:pr-20">
          <Link href="/about">About</Link>
          <Link href="/industries">Industries</Link>
          <Link href="/contact">Contact</Link>
        </p>
      </div>
    </footer>
  );
}
