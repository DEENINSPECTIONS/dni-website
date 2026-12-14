import { Eyebrow } from "./Eyebrow";
import { Icon, type IconName } from "./Icon";

const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: "box", title: "Product quality", text: "First-article, in-process and pre-shipment inspections catch problems at each stage of production." },
  { icon: "gear", title: "Manufacturing quality control", text: "Years of helping suppliers set up and maintain reliable manufacturing processes." },
  { icon: "shield", title: "Certification preparation", text: "Help for suppliers to meet IEC, ISO 9001 and social responsibility standards." },
  { icon: "list", title: "Supply chain compliance", text: "Experience with the requirements of Walmart, Home Depot, Lowe's and Dick's Sporting Goods." },
];

export function WhyChoose() {
  return (
    <section className="py-16 lg:py-24">
      <div className="wrap">
        <div data-reveal className="mb-10 text-center">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 className="display text-3xl sm:text-5xl">We work <span className="text-brand">for you,</span> not your supplier</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-navy/70">
            Our quality engineers have assisted numerous suppliers, and our reports fulfil regulatory requirements.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <li key={r.title} data-reveal style={{ "--delay": `${i * 0.1}s` } as React.CSSProperties}>
              <div className="panel h-full p-6 transition-[translate] duration-300 hover:-translate-y-1.5">
                <span className="grid size-14 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon name={r.icon} className="size-7" />
                </span>
                <h3 className="mt-6 text-xl leading-snug font-semibold">{r.title}</h3>
                <p className="mt-2 text-navy/65">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
