import Image from "next/image";

/** The DNI logo file. `light` puts it on a white plate for dark backgrounds. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-block ${light ? "rounded-xl bg-white px-3 py-2" : ""}`}>
      <Image src="/images/logo.png" alt="DNI, Deen Inspections Pvt. Ltd." width={116} height={75} unoptimized loading="eager" className="h-12 w-auto" />
    </span>
  );
}
