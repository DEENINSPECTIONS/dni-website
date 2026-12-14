const paths = {
  box: "M12 3 20 7.5v9L12 21l-8-4.500v-9L12 3Zm-8 4.500 8 4.500 8-4.500M12 12v9",
  shield: "M12 3 19 6v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6l7-3Zm-3 9 2 2 4-4",
  list: "M9 4h6v3H9zM9 5.500H6V21h12V5.500h-3M9 12l1.500 1.500L13 11M9 17h6",
  ship: "M3 17c2 2 4 2 6 0 2 2 4 2 6 0 2 2 4 2 6 0M5 15l-1-4h16l-1 4M7 11V6h10v5M12 6V3",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0-6v3m0 12v3M3 12h3m12 0h3M5.600 5.600l2.100 2.100m8.600 8.600 2.100 2.100m0-12.800-2.100 2.100m-8.600 8.600-2.100 2.100",
  chart: "M4 20V4M4 20h16M8 16v-4m4 4V8m4 8v-6",
  code: "m9 7-5 5 5 5m6-10 5 5-5 5",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.500 2.500 3.500 5.500 3.500 9s-1 6.500-3.500 9c-2.500-2.500-3.500-5.500-3.500-9s1-6.500 3.500-9Z",
  check: "m5 12.500 4.500 4.500L19 7.500",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z",
  chat: "M21 12a8.500 8.500 0 0 1-12.500 7.500L3 21l1.500-5.500A8.500 8.500 0 1 1 21 12Z",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  home: "M3 11 12 3l9 8M5 9.5V21h14V9.500M10 21v-6h4v6",
  chevron: "m9 6 6 6-6 6",
  arrow: "M7 17 17 7M9 7h8v8",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
