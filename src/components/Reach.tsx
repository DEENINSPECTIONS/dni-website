import Image from "next/image";
import { countries, flagCodes } from "@/lib/site";

export function Reach() {
  return (
    <div className="ticker-box overflow-hidden py-6" tabIndex={0} role="region" aria-label={`We inspect and audit in ${countries.join(", ")} and more`}>
      <div aria-hidden className="ticker flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex gap-4 pr-4">
            {countries.map((c) => (
              <li key={c} className="flex items-center gap-3 rounded-full bg-white py-3 pr-6 pl-4 font-medium whitespace-nowrap shadow-md shadow-brand/10">
                <Image src={`/flags/${flagCodes[c]}.svg`} alt="" width={24} height={24} unoptimized className="size-6 rounded-full object-cover ring-1 ring-navy/10" />
                {c}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
