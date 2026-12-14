import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Eyebrow } from "@/components/Eyebrow";
import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact Deen Inspections Pvt. Ltd. in Thrissur, Kerala. Call or WhatsApp ${site.phone} or email ${site.email}.`,
  alternates: { canonical: "/contact" },
};

const channels: { icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: "phone", label: "Call us", value: site.phone, href: site.tel },
  { icon: "chat", label: "WhatsApp", value: "Start a chat", href: site.whatsapp, external: true },
  { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
];

const include = ["The product and order quantity", "Where the factory is", "When the goods will be ready", "The service or standard you need"];

const directions = "https://www.google.com/maps/search/?api=1&query=10.438528,76.125972";

export default function Contact() {
  return (
    <>
      <section className="mist relative isolate -mt-24 overflow-hidden pt-32 pb-10 sm:pt-40 sm:pb-14">
        <span aria-hidden className="dotgrid absolute top-32 left-4 -z-10 hidden h-40 w-28 lg:block" />
        <span aria-hidden className="dotgrid absolute right-4 bottom-24 -z-10 hidden h-40 w-28 lg:block" />
        <div className="wrap rise text-center">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand/10 py-1.5 pr-4 pl-3 text-sm font-medium">
                <Icon name="chat" className="size-5 text-brand" /> Contact us
              </p>
          <h1 className="display mx-auto max-w-3xl text-4xl sm:text-6xl">Let&apos;s check <span className="text-brand">your next order</span></h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-navy/70">Send an enquiry, message us on WhatsApp or call. Whichever is quickest for you.</p>
        </div>
        <ul className="wrap rise mt-8 grid gap-3 [animation-delay:0.2s] sm:mt-12 md:grid-cols-3 md:gap-5">
          {channels.map((c) => (
            <li key={c.label}>
              <a href={c.href} {...(c.external && { target: "_blank", rel: "noopener noreferrer" })} className="group panel flex h-full items-center gap-4 p-4 sm:p-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand/10 text-brand sm:size-14">
                  <Icon name={c.icon} />
                </span>
                <span className="min-w-0 grow">
                  <span className="block text-sm text-navy/60">{c.label}</span>
                  <span className="block text-lg font-semibold break-words group-hover:text-brand lg:text-xl">{c.value}</span>
                </span>
                <Icon name="arrow" className="size-5 text-brand" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="enquiry" className="wrap grid gap-6 py-12 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div data-reveal="left" className="panel p-5 sm:p-10">
          <h2 className="display text-3xl sm:text-4xl">Send an <span className="text-brand">enquiry</span></h2>
          <p className="mt-2 mb-8 text-navy/65">All fields are needed except the message.</p>
          <Suspense fallback={<p>Loading the enquiry form.</p>}>
            <EnquiryForm />
          </Suspense>
        </div>

        <div data-reveal="right" className="flex flex-col rounded-[1.5rem] bg-linear-to-br from-[#0787d6] to-[#0a4f94] p-6 text-white max-sm:mx-[calc(50%-50vw)] max-sm:rounded-none max-sm:px-4 max-sm:py-10 sm:p-10">
          <h2 className="display text-2xl sm:text-3xl">Helpful to include</h2>
          <ul className="mt-6 space-y-3">
            {include.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-brand"><Icon name="check" className="size-3.5" /></span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 border-t border-white/15 pt-8 lg:mt-auto">
            <h2 className="text-xl font-semibold">Our office</h2>
            <address className="mt-3 leading-7 text-white/90 not-italic">
              {site.name}
              <br />
              {site.address.street}
              <br />
              {site.address.city} {site.address.postal}, {site.address.region}, {site.address.country}
            </address>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn mt-6 bg-white text-navy hover:bg-sky">
              Get directions <Icon name="arrow" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <div className="wrap pb-12 lg:pb-20">
        <div data-reveal="zoom" className="overflow-hidden rounded-3xl border border-navy/10">
          <iframe src={site.map} title="Map showing the DNI office in Thrissur" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-80 w-full border-0 sm:h-[26rem]" />
        </div>
      </div>
    </>
  );
}
