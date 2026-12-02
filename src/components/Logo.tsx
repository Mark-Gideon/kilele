/** Concept "Summit" mark. Replace with the designer's final SVG. */
export function LogoMark({ className = "h-9 w-11", reversed = false }: { className?: string; reversed?: boolean }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <circle cx="86" cy="28" r="12" fill="rgb(var(--color-accent))" />
      <polygon points="52,90 86,40 120,90" fill="rgb(var(--color-secondary))" />
      <polygon points="0,90 44,14 88,90" fill={reversed ? "rgb(var(--color-cream))" : "rgb(var(--color-primary))"} />
      {!reversed && <polygon points="44,14 33,33 39,29 45,34 50,29 55,33" fill="rgb(var(--color-cream))" />}
    </svg>
  );
}

export function Logo({ reversed = false, sub = "GROUP" }: { reversed?: boolean; sub?: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark reversed={reversed} />
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-lg font-bold tracking-[0.08em] ${reversed ? "text-cream" : "text-primary"}`}>
          KILELE
        </span>
        <span className={`mt-1 text-[10px] font-semibold tracking-[0.45em] ${reversed ? "text-cream/70" : "text-muted"}`}>
          {sub}
        </span>
      </span>
    </span>
  );
}
