import Image from "next/image";
import Link from "next/link";
import type { Group } from "@/lib/services";
import { Icon } from "./Icon";

const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "sm:col-span-2 lg:col-span-2"];

export function ItSolutions({ group, preview = false }: { group: Group; preview?: boolean }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
      {group.services.map((s, i) => (
        <li key={s.slug} data-reveal style={{ "--delay": `${(i % 3) * 0.1}s` } as React.CSSProperties} className={`min-w-0 ${spans[i]} ${preview && i >= 3 ? "max-sm:hidden" : ""}`}>
          <Link href={`/${group.slug}/${s.slug}`} className="group panel flex h-full flex-col p-3 hover:shadow-2xl hover:shadow-brand/20">
            {/* Fixed height per row, so the wide and narrow cards stay level. */}
            <div className="relative h-56 overflow-hidden rounded-2xl lg:h-64">
              <Image
                src={s.image!.src}
                alt={s.image!.alt}
                fill
                sizes={`(min-width: 1024px) ${i < 2 ? "50vw" : "33vw"}, (min-width: 640px) 50vw, 100vw`}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex items-end justify-between gap-4 p-4 pt-5">
              <span>
                <span className="block text-xl font-semibold sm:text-2xl">{s.name}</span>
                <span className="mt-1 block text-navy/65">{s.summary}</span>
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ice text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <Icon name="arrow" className="size-5" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
