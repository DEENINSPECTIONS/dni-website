import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  lead?: string;
  image?: { src: string; alt: string };
  trail?: { href: string; label: string }[];
};

export function PageHero({ title, lead, image, trail }: Props) {
  return (
    <section className="sky -mt-24 pt-36 pb-12 sm:pt-44">
      <div className="wrap rise text-center">
        {trail && (
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-navy/70">
            {trail.map((t, i) => (
              <span key={t.href}>
                {i > 0 && <span aria-hidden className="mx-2">/</span>}
                <Link href={t.href} className="underline underline-offset-4 hover:text-brand">{t.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <h1 className="display mx-auto max-w-4xl text-4xl sm:text-6xl">{title}</h1>
        {lead && <p className="mx-auto mt-5 max-w-2xl text-lg text-navy/70">{lead}</p>}
        {image && (
          <div className="relative mx-auto mt-10 aspect-[600/376] max-w-3xl overflow-hidden rounded-3xl border-4 border-white shadow-2xl shadow-brand/20">
            <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1707px) 45vw, (min-width: 800px) 768px, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
