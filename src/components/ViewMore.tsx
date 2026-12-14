import Link from "next/link";
import { Icon } from "./Icon";

/** On phones, where the home page shows only a few items, links to the full list. */
export function ViewMore({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div className="mt-8 text-center sm:hidden">
      <Link href={href} className="btn btn-blue">
        {children} <Icon name="arrow" className="size-4" />
      </Link>
    </div>
  );
}
