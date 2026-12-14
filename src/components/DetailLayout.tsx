import Link from "next/link";
import { site } from "@/lib/site";
import { Icon, type IconName } from "./Icon";
import { WhatsAppIcon } from "./QuickActions";

type Props = {
  parent: { href: string; label: string };
  heading: string;
  menu: { href: string; label: string }[];
  current: string;
  title: string;
  summary: string;
  /** Picture placed behind the right side of the header card. */
  art: React.ReactNode;
  points: { icon: IconName; title: string; text: string }[];
  children: React.ReactNode;
};

/** Frame shared by service and industry pages: breadcrumb, side menu, header card and points. */
export function DetailLayout({ parent, heading, menu, current, title, summary, art, points, children }: Props) {
  const enquire = `/contact?service=${encodeURIComponent(title)}#enquiry`;
  // The last word of the title is picked out in blue.
  const cut = title.lastIndexOf(" ");
  const card = "rounded-3xl border border-white bg-white/85 shadow-xl shadow-brand/10";

  // Tells search engines where this page sits. Group pages only redirect, so they are left out.
  const trail = [{ label: "Home", href: "/" }, { label: title, href: current }];
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.label, item: `${site.url}${t.href}` })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
      <div className="mist relative isolate -mt-24 overflow-clip pt-28 pb-10">
        <span aria-hidden className="dotgrid absolute top-32 left-3 -z-10 hidden h-52 w-24 xl:block" />

        <div className="wrap rise">
          <nav aria-label="Breadcrumb" className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand/15 bg-white/80 py-1.5 pr-4 pl-1.5 text-sm">
            <Link href="/" aria-label="Home" className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
              <Icon name="home" className="size-4" />
            </Link>
            <Link href={parent.href} className="shrink-0 font-medium hover:text-brand">{parent.label}</Link>
            <Icon name="chevron" className="size-3.5 text-navy/50" />
            <span aria-current="page" className="truncate text-brand">{title}</span>
          </nav>

          <div className="mt-5 grid grid-cols-1 items-start gap-5 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8">
            {/* Phones: a dropdown. The key closes it again after moving to another page. */}
            <details key={current} className="group min-w-0 overflow-hidden rounded-2xl bg-white shadow-xl shadow-brand/15 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-linear-to-r from-[#0064c2] to-[#0a8fe0] px-5 py-4 font-medium text-white [&::-webkit-details-marker]:hidden">
                {title}
                <Icon name="chevron" className="size-5 rotate-90 transition-transform group-open:-rotate-90" />
              </summary>
              <ul className="max-h-[60svh] overflow-y-auto p-2">
                {menu.map((x) => (
                  <li key={x.href} className="border-b border-navy/5 last:border-0">
                    <Link
                      href={x.href}
                      aria-current={x.href === current ? "page" : undefined}
                      className="block rounded-xl px-4 py-3 text-sm font-medium aria-[current=page]:bg-ice aria-[current=page]:text-brand"
                    >
                      {x.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            {/* Desktop: side menu. */}
            <nav aria-label={heading} className="hidden min-w-0 lg:sticky lg:top-28 lg:block lg:overflow-hidden lg:rounded-3xl lg:bg-white/90 lg:shadow-xl lg:shadow-brand/15">
              <h2 className="flex items-center gap-3 rounded-3xl bg-linear-to-br from-[#0a68c4] to-[#06336b] px-5 py-5 text-lg leading-6 font-semibold text-white lg:flex">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15"><Icon name="shield" className="size-7" /></span>
                {heading}
              </h2>
              <ul className="max-h-[calc(100svh-14rem)] overflow-y-auto p-3">
                {menu.map((x) => (
                  <li key={x.href} className="border-b border-navy/5 last:border-0">
                    <Link
                      href={x.href}
                      aria-current={x.href === current ? "page" : undefined}
                      className="group flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-medium hover:bg-ice aria-[current=page]:bg-linear-to-r aria-[current=page]:from-[#0064c2] aria-[current=page]:to-[#0a8fe0] aria-[current=page]:text-white"
                    >
                      {x.label}
                      <Icon name="chevron" className="size-4 text-brand group-aria-[current=page]:text-white" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <article className="min-w-0 space-y-5">
              <header className={`relative isolate overflow-hidden ${card}`}>
                {art}
                <div className="p-6 sm:p-8 md:w-3/5">
                  <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white py-1.5 pr-4 pl-2 text-sm font-medium">
                    <Icon name="shield" className="size-5 text-brand" /> {heading}
                  </p>
                  <h1 className="display mt-4 text-3xl sm:text-5xl">
                    {title.slice(0, cut + 1)}
                    <span className="text-brand">{title.slice(cut + 1)}</span>
                  </h1>
                  <p className="mt-3 max-w-sm text-navy/75 sm:text-lg">{summary}</p>
                  <div className="mt-5 hidden flex-wrap gap-3 sm:flex">
                    <Link href={enquire} className="btn btn-blue">
                      Enquire now <Icon name="arrow" className="size-4" />
                    </Link>
                    <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn border border-brand/35 bg-white hover:border-brand">
                      <WhatsAppIcon className="size-5 text-brand" /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </header>

              {children}

              <ul className="grid gap-4 sm:grid-cols-3">
                {points.map((pt) => (
                  <li key={pt.title} className={`flex items-center gap-4 p-4 ${card}`}>
                    <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
                      <Icon name={pt.icon} className="size-7" />
                    </span>
                    <p className="leading-6">
                      <span className="block font-semibold">{pt.title}</span>
                      <span className="block text-navy/65">{pt.text}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
