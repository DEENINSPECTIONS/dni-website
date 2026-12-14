// One drawing per product category, on a 48x48 grid.
const art: Record<string, string> = {
  furniture: "M10 22v-7a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v7M10 22a4 4 0 0 0-4 4v10h36V26a4 4 0 0 0-8 0v3H14v-3a4 4 0 0 0-4-4ZM10 36v4M38 36v4",
  bicycles: "M12 40a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM36 40a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 32l7-13h13l4 13M19 19l6 13 7-13M15 14h7M32 19l-2-7h5",
  machinery: "M24 17a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 6h6l1 5 4 2 5-3 4 4-3 5 2 4 5 1v6l-5 1-2 4 3 5-4 4-5-3-4 2-1 5h-6l-1-5-4-2-5 3-4-4 3-5-2-4-5-1v-6l5-1 2-4-3-5 4-4 5 3 4-2Z",
  "household-appliances": "M11 6h26v36H11zM11 17h26M16 11h2M23 11h2M24 23a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM18 31c4-3 8 3 12 0",
  "consumer-electronics": "M10 11h28v21H10zM5 37h38l-3-5H8zM20 37h8",
  lighting: "M24 6a12 12 0 0 0-7 22c2 2 3 3 3 6h8c0-3 1-4 3-6a12 12 0 0 0-7-22ZM20 38h8M21 42h6M20 19l4 5 4-5M24 24v10",
  toys: "M7 27h15v15H7zM26 27h15v15H26zM16 11h16v16H16zM24 15l4 8h-8z",
  "pet-toys": "M24 25c-6 0-11 8-11 12 0 6 7 3 11 3s11 3 11-3c0-4-5-12-11-12ZM11 26a3 4 0 1 0 0-8 3 4 0 0 0 0 8ZM18 17a3 4 0 1 0 0-8 3 4 0 0 0 0 8ZM30 17a3 4 0 1 0 0-8 3 4 0 0 0 0 8ZM37 26a3 4 0 1 0 0-8 3 4 0 0 0 0 8Z",
  footwear: "M6 16h10c1 6 6 9 12 10l9 3c4 1 6 3 6 7H6zM6 36v4h37v-4M22 24l3-4M27 26l3-4",
  textiles: "M17 8 6 15l4 8 5-2v20h18V21l5 2 4-8-11-7c-2 6-12 6-14 0Z",
  bags: "M9 17h30l3 25H6zM17 22v-9a7 7 0 0 1 14 0v9",
  telecom: "M14 5h20v38H14zM21 9h6M22 38h4",
  "fibre-optic-cable": "M24 14a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM24 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM24 14V5M31 17l8-7M14 24H5M17 31l-8 8M34 24h9",
  "electrical-tools": "M7 11h25l5 4v8l-5 3H7zM37 17h7v4h-7M14 26l-3 16h11l3-16M24 26v6h5M13 16h10",
  tyres: "M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38ZM24 14a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM24 14v20M14 24h20M17 8l3 7M31 8l-3 7M17 40l3-7M31 40l-3-7",
  medical: "M18 7h12v11h11v12H30v11H18V30H7V18h11z",
  cosmetics: "M11 22h12v20H11zM13 22v-8l8-6v14M29 18h9v5h-9zM27 23h13v19H27zM27 31h13",
};

export function ProductArt({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={art[slug]} />
    </svg>
  );
}
