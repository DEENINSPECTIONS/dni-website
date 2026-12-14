import Link from "next/link";
import { industries } from "@/lib/industries";
import { Icon } from "./Icon";
import { ProductArt } from "./ProductArt";

export function IndustryGroups({ limit = industries.length }: { limit?: number }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
      {industries.slice(0, limit).map((i, n) => (
        <li key={i.slug} data-reveal="zoom" style={{ "--delay": `${(n % 6) * 0.07}s` } as React.CSSProperties}>
          <Link href={`/industries/${i.slug}`} className="group panel flex h-full flex-col items-center px-3 py-7 text-center hover:bg-brand hover:text-white focus-visible:bg-brand focus-visible:text-white">
            <span className="grid size-20 place-items-center rounded-full bg-ice text-brand transition-[background-color,scale] duration-300 group-hover:scale-110 group-hover:bg-white">
              <ProductArt slug={i.slug} className="size-11" />
            </span>
            <span className="mt-5 leading-snug font-semibold">{i.name}</span>
          </Link>
        </li>
      ))}
      <li data-reveal="zoom">
        <Link href="/industries" className="group flex h-full min-h-44 flex-col items-center justify-center gap-4 rounded-3xl bg-navy px-3 py-7 text-center font-semibold text-white transition-colors hover:bg-brand">
          <span className="grid size-14 place-items-center rounded-full bg-white text-brand">
            <Icon name="arrow" className="size-6" />
          </span>
          View all {industries.length}
        </Link>
      </li>
    </ul>
  );
}
