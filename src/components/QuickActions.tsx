import Link from "next/link";
import { site } from "@/lib/site";

export const WhatsAppIcon = ({ className = "size-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="currentColor" aria-hidden>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.200s1 2.600 1.100 2.800c.1.2 1.9 3 4.700 4.100 1.800.8 2.500.8 3.300.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3Z" />
  </svg>
);

export function QuickActions() {
  return (
    <>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with DNI on WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 place-items-center rounded-full bg-[#1faf54] text-white shadow-xl shadow-navy/30 hover:bg-[#178f43] md:grid"
      >
        <WhatsAppIcon />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-navy/15 bg-white pb-[env(safe-area-inset-bottom)] text-sm font-semibold md:hidden">
        <a href={site.tel} className="py-4 text-center">Call</a>
        <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#137a3a] py-4 text-white">
          <WhatsAppIcon /> WhatsApp
        </a>
        <Link href="/contact#enquiry" className="bg-brand py-4 text-center text-white">Enquire now</Link>
      </div>
    </>
  );
}
