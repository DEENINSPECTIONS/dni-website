import Image from "next/image";
import Link from "next/link";
import { countries, site } from "@/lib/site";
import { Icon, type IconName } from "./Icon";
import { WhatsAppIcon } from "./QuickActions";

const facts: { icon: IconName; value: string; unit?: string; label: string }[] = [
  { icon: "search", value: "100+", label: "qualified inspectors" },
  { icon: "shield", value: "10+", unit: "years", label: "of inspection and audit experience" },
  { icon: "globe", value: `${countries.length}+`, unit: "countries", label: "across Asia and the MENA region" },
];

const badge = "float absolute grid size-16 place-items-center rounded-2xl bg-white text-brand shadow-xl shadow-brand/20";

type Props = {
  badgeText?: string;
  title?: React.ReactNode;
  lead?: string;
  image?: { src: string; alt: string };
};

/** The page header shared by Home and About. The defaults are the home page's. */
export function Hero({
  badgeText = "Trusted inspection and audit partner",
  title = <>Quality inspection that works <span className="text-brand">for you,</span> not your supplier</>,
  lead = "Impartial third-party inspection and factory audit across Asia and the MENA region.",
  image = { src: "/images/stock/hero-home.jpg", alt: "Inspector holding a tablet in a warehouse aisle" },
}: Props) {
  return (
    <section className="mist relative isolate -mt-24 overflow-hidden pt-32 pb-8 sm:pt-36">
      <span aria-hidden className="dotgrid absolute top-32 left-4 -z-10 hidden h-40 w-28 lg:block" />
      <span aria-hidden className="dotgrid absolute right-4 bottom-32 -z-10 hidden h-40 w-28 lg:block" />

      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <p className="rise inline-flex items-center gap-2 rounded-full bg-brand/10 py-1.5 pr-4 pl-3 text-sm font-medium">
            <Icon name="shield" className="size-5 text-brand" /> {badgeText}
          </p>
          <h1 className="rise display mt-5 text-[clamp(2.3rem,4.3vw,3.75rem)]">
            {title}
          </h1>
          <p className="rise mx-auto mt-5 [animation-delay:0.12s] max-w-xl text-lg text-navy/70 lg:mx-0">
            {lead}
          </p>
          <div className="rise mt-8 flex [animation-delay:0.24s] justify-center gap-2 whitespace-nowrap sm:gap-3 lg:justify-start">
            <Link href="/contact#enquiry" className="btn btn-blue gap-1.5 px-3 text-[0.8rem] sm:gap-3 sm:px-8 sm:text-base">
              Enquire now <Icon name="arrow" className="size-4" />
            </Link>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn gap-1.5 border border-brand/35 bg-white px-3 text-[0.8rem] hover:border-brand sm:gap-3 sm:px-6 sm:text-base">
              <WhatsAppIcon className="size-4 text-brand sm:size-6" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="rise relative hidden px-4 py-6 [animation-delay:0.15s] sm:block">
          <svg aria-hidden viewBox="0 0 700 460" preserveAspectRatio="none" className="absolute -inset-x-3 inset-y-0 h-full w-[calc(100%+1.5rem)] text-brand/50">
            <ellipse cx="350" cy="230" rx="345" ry="170" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(-14 350 230)" />
          </svg>
          {/* Tilted frame. It matches the photo's own 600x376 shape, so nothing is cropped. */}
          <div className="relative rounded-[2rem] bg-white p-2 shadow-2xl shadow-brand/25 [transform:perspective(1400px)_rotateY(-8deg)_rotate(2deg)]">
            <Image
              src={image.src}
              alt={image.alt}
              width={600}
              height={376}
              fetchPriority="high"
              sizes="(min-width: 1707px) 38vw, (min-width: 1024px) 620px, 100vw"
              className="h-auto w-full rounded-3xl"
            />
          </div>
          <span aria-hidden className={`${badge} top-0 right-0`}><Icon name="shield" className="size-8" /></span>
          <span aria-hidden className={`${badge} bottom-6 left-0 [animation-delay:1.5s]`}><Icon name="chart" className="size-8" /></span>
        </div>
      </div>

      {/* Phones get three compact columns; wider screens get roomier cells. */}
      <ul className="rise wrap panel mt-8 [animation-delay:0.4s] grid grid-cols-3 divide-x divide-navy/10">
        {facts.map((f) => (
          <li key={f.label} className="flex flex-col items-center gap-1 px-3 py-5 text-center sm:gap-4 sm:p-5 lg:flex-row lg:justify-center lg:text-left">
            <span className="hidden size-14 shrink-0 place-items-center rounded-full bg-brand/10 text-brand sm:grid">
              <Icon name={f.icon} className="size-7" />
            </span>
            <p>
              <span className="display block text-3xl text-brand tabular-nums sm:text-2xl sm:text-navy">
                <span data-count>{f.value}</span>
                {f.unit && <span className="hidden sm:inline"> {f.unit}</span>}
              </span>
              <span className="block text-xs text-navy/65 sm:text-sm sm:text-navy/60">
                {f.unit && <span className="sm:hidden">{f.unit} </span>}
                {f.label}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
