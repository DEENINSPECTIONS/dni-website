export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-brand">
      <span aria-hidden className="size-3 rounded-full border-2 border-brand" />
      {children}
    </p>
  );
}
