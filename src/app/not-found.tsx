import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <h1 className="display text-5xl sm:text-7xl">This page is not here.</h1>
      <p className="mt-6 text-lg">The address may have changed. Start from the home page or contact us.</p>
      <p className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn bg-brand text-white">Go to the home page</Link>
        <Link href="/contact" className="btn border border-navy/30">Contact us</Link>
      </p>
    </section>
  );
}
