import Link from "next/link";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

export function CtaBand({ service, bright = false }: { service?: string; bright?: boolean }) {
  return (
    <section className="wrap pt-16 pb-16 lg:pt-20">
      <div data-reveal="zoom" className={`rounded-[2rem] px-6 py-16 text-center text-white ${bright ? "bg-linear-to-br from-[#0787d6] to-[#0a4f94] shadow-2xl shadow-brand/30" : "bg-navy"}`}>
        <h2 className="display mx-auto max-w-2xl text-3xl sm:text-5xl">Tell us what needs checking, and where</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={service ? `/contact?service=${encodeURIComponent(service)}#enquiry` : "/contact#enquiry"} className="btn bg-white text-navy hover:bg-sky">
            Enquire now <Icon name="arrow" className="size-4" />
          </Link>
          <a href={site.tel} className="btn border border-white/70 hover:bg-white hover:text-navy">Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
