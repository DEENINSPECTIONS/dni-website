import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { Icon } from "./Icon";

/** All inspection stages at once, numbered in the order an order moves through a factory. */
export function StageGrid({ stages, preview = false }: { stages: Service[]; preview?: boolean }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stages.map((s, i) => (
        <li key={s.slug} data-reveal style={{ "--delay": `${(i % 3) * 0.12}s` } as React.CSSProperties} className={preview && i >= 3 ? "max-sm:hidden" : undefined}>
          <Link href={`/inspection/${s.slug}`} className="group panel flex h-full flex-col p-2.5 hover:shadow-2xl hover:shadow-brand/20">
            <div className="relative">
              {/* Frame matches the photo's 600x376 shape, so nothing is cropped. */}
              <Image
                src={s.image!.src}
                alt={s.image!.alt}
                width={600}
                height={376}
                sizes="(min-width: 1707px) 23vw, (min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full rounded-2xl"
              />
              <span aria-hidden className="display absolute -bottom-6 left-4 grid size-12 place-items-center rounded-full border-4 border-white bg-brand text-lg text-white">
                {i + 1}
              </span>
            </div>
            <div className="flex grow flex-col px-4 pt-10 pb-4">
              <h3 className="text-xl leading-snug font-semibold">{s.name}</h3>
              <p className="mt-2 mb-5 text-navy/65">{s.summary}</p>
              <span className="mt-auto flex items-center justify-between border-t border-navy/10 pt-4 font-medium text-brand">
                How {s.short} works
                <span className="grid size-9 place-items-center rounded-full bg-ice transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon name="arrow" className="size-4" />
                </span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
