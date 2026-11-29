const GOLD = {
  light: "#e4d3b0",
  mid: "#c6a56a",
  dark: "#8a7049",
} as const;

function EmblemSvg({ className = "h-9 w-9" }: { className?: string }) {
  const id = "fatlum-diamond-gold";
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={GOLD.light} />
          <stop offset="48%" stopColor={GOLD.mid} />
          <stop offset="100%" stopColor={GOLD.dark} />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16.25" fill="none" stroke={`url(#${id})`} strokeWidth="0.7" />
      <path d="M18 10.2 24.8 16.2 18 25.8 11.2 16.2Z" fill="none" stroke={GOLD.light} strokeWidth="0.55" />
      <path d="M11.2 16.2h13.6" fill="none" stroke={GOLD.mid} strokeWidth="0.45" />
      <path d="M18 10.2 14.4 16.2 18 25.8 21.6 16.2Z" fill={GOLD.mid} fillOpacity="0.92" stroke="none" />
      <path d="M18 10.2 14.4 16.2 11.2 16.2Z" fill={GOLD.light} fillOpacity="0.55" />
      <path d="M18 10.2 21.6 16.2 24.8 16.2Z" fill={GOLD.dark} fillOpacity="0.35" />
      <path d="M14.4 16.2 18 25.8 21.6 16.2Z" fill={GOLD.dark} fillOpacity="0.2" />
    </svg>
  );
}

export function BrandEmblem({ className = "h-9 w-9" }: { className?: string }) {
  return <EmblemSvg className={className} />;
}

export function BrandWordmark({ subline = "DIAMONDS", className = "" }: { subline?: string; className?: string }) {
  return (
    <span className={`leading-none ${className}`}>
      <span className="block font-serif text-[1.15rem] tracking-[0.12em] text-ink min-[420px]:text-[1.35rem] min-[420px]:tracking-[0.2em]">
        FATLUM
      </span>
      <span className="mt-1 hidden text-[9px] uppercase tracking-[0.32em] text-muted min-[420px]:block">{subline}</span>
    </span>
  );
}

export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex min-h-11 items-center gap-3 ${className}`}>
      <BrandEmblem className="h-9 w-9 shrink-0" />
      <BrandWordmark />
    </span>
  );
}