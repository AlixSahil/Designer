/** Small pill label with a ✳ mark, used above section headings. */
export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`label inline-flex items-center gap-2 rounded-full border border-line bg-ink px-3.5 py-1.5 text-mute ${className}`}>
      <span className="text-sm leading-none text-accent" aria-hidden>✳</span>
      {children}
    </span>
  );
}
