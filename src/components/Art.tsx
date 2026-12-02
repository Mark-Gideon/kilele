import type { Art as ArtKind } from "@/data/products";

/**
 * PLACEHOLDER ILLUSTRATIONS
 * Simple drawn artwork stands in for photos until the farm shoot.
 * To use real photos, swap <Art> for next/image with the photo URL.
 */

const bg: Record<string, string> = {
  ribs: "from-[#8C3B1E] to-[#B8642F]",
  leg: "from-[#8C3B1E] to-[#B8642F]",
  cubes: "from-[#7A3A22] to-[#A45A35]",
  mince: "from-[#8A4A3A] to-[#B56B57]",
  mutura: "from-[#5E2A1C] to-[#8C3B1E]",
  goat: "from-primary to-[#2C6149]",
  breeding: "from-[#2C6149] to-secondary",
  box: "from-primary-dark to-primary",
  kachumbari: "from-[#B23A2E] to-[#3E8E4F]",
  spice: "from-[#6B4A2B] to-[#A67B48]",
  charcoal: "from-[#1F1F1F] to-[#4A4A4A]",
  soda: "from-[#1C4E80] to-[#3D7CC9]",
  drink: "from-[#3B1F2B] to-[#7A3B52]",
  farm: "from-primary to-secondary",
  fire: "from-[#3B1A0E] to-[#C2571E]",
  lounge: "from-gardens to-[#C9783F]",
  systems: "from-systems to-[#2D4E7E]",
};

function Glyph({ kind }: { kind: string }) {
  const cream = "rgb(var(--color-cream))";
  const gold = "rgb(var(--color-accent))";
  switch (kind) {
    case "ribs":
    case "leg":
      return (
        <g fill="none" stroke={cream} strokeWidth="5" strokeLinecap="round">
          <path d="M30 70 Q60 30 90 30" />
          <path d="M38 76 Q66 40 96 42" />
          <path d="M46 82 Q72 52 100 56" />
          <ellipse cx="70" cy="58" rx="40" ry="26" stroke={gold} strokeWidth="3" opacity="0.6" />
        </g>
      );
    case "cubes":
      return (
        <g fill={cream} opacity="0.95">
          <rect x="32" y="40" width="22" height="22" rx="4" />
          <rect x="60" y="34" width="22" height="22" rx="4" />
          <rect x="50" y="62" width="22" height="22" rx="4" />
          <rect x="80" y="60" width="22" height="22" rx="4" fill={gold} />
        </g>
      );
    case "mince":
      return (
        <g fill={cream}>
          {Array.from({ length: 18 }).map((_, i) => (
            <circle key={i} cx={40 + ((i * 13) % 60)} cy={40 + ((i * 7) % 40)} r={4 + (i % 3)} opacity={0.6 + (i % 4) / 10} />
          ))}
        </g>
      );
    case "goat":
    case "breeding":
      return (
        <g fill={cream}>
          <ellipse cx="66" cy="62" rx="30" ry="16" />
          <rect x="44" y="72" width="5" height="22" rx="2" />
          <rect x="54" y="72" width="5" height="22" rx="2" />
          <rect x="76" y="72" width="5" height="22" rx="2" />
          <rect x="86" y="72" width="5" height="22" rx="2" />
          <path d="M92 56 L106 44 L112 50 L100 64 Z" />
          <path d="M104 44 Q100 30 92 28" stroke={cream} strokeWidth="3" fill="none" />
          <circle cx="112" cy="36" r="9" fill={gold} />
        </g>
      );
    case "box":
      return (
        <g>
          <rect x="30" y="44" width="80" height="44" rx="6" fill={cream} />
          <path d="M30 44 L44 28 L96 28 L110 44 Z" fill={gold} />
          <rect x="62" y="44" width="16" height="44" fill="rgb(var(--color-primary))" opacity="0.5" />
        </g>
      );
    case "kachumbari":
      return (
        <g>
          <ellipse cx="70" cy="66" rx="40" ry="16" fill={cream} />
          <circle cx="56" cy="58" r="8" fill="#D9473A" />
          <circle cx="74" cy="54" r="7" fill="#D9473A" />
          <circle cx="86" cy="60" r="6" fill="#8BC34A" />
          <circle cx="64" cy="64" r="5" fill="#F5F0E6" stroke="#C9B8A0" />
        </g>
      );
    case "spice":
      return (
        <g>
          <rect x="52" y="34" width="36" height="54" rx="8" fill={cream} />
          <rect x="52" y="28" width="36" height="12" rx="4" fill={gold} />
        </g>
      );
    case "charcoal":
      return (
        <g fill="#2B2B2B" stroke={gold} strokeWidth="2">
          <path d="M36 80 L50 56 L66 62 L60 84 Z" />
          <path d="M62 84 L72 58 L92 60 L96 82 Z" />
          <path d="M48 56 L62 40 L80 48 L70 60 Z" />
        </g>
      );
    case "soda":
    case "drink":
      return (
        <g fill={cream}>
          <rect x="46" y="40" width="16" height="48" rx="6" />
          <rect x="66" y="34" width="16" height="54" rx="6" />
          <rect x="86" y="44" width="16" height="44" rx="6" opacity="0.8" />
          <rect x="50" y="32" width="8" height="10" rx="2" fill={gold} />
          <rect x="70" y="26" width="8" height="10" rx="2" fill={gold} />
        </g>
      );
    case "fire":
      return (
        <g>
          <path d="M70 24 C84 46 96 52 92 72 C88 90 52 90 48 72 C44 56 60 50 70 24 Z" fill={gold} />
          <path d="M70 50 C76 60 82 64 80 74 C78 84 62 84 60 74 C58 66 66 62 70 50 Z" fill={cream} />
        </g>
      );
    case "systems":
      return (
        <g fill="none" stroke={cream} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <rect x="30" y="34" width="80" height="50" rx="6" />
          <polyline points="56,50 46,59 56,68" stroke={gold} />
          <polyline points="84,50 94,59 84,68" stroke={gold} />
        </g>
      );
    case "lounge":
      return (
        <g>
          <circle cx="96" cy="34" r="10" fill={gold} />
          <path d="M20 90 Q50 60 80 76 T140 70 L140 100 L20 100 Z" fill="rgb(var(--color-primary))" opacity="0.6" />
          <rect x="50" y="56" width="40" height="6" rx="3" fill={cream} />
          <rect x="56" y="62" width="4" height="18" fill={cream} />
          <rect x="80" y="62" width="4" height="18" fill={cream} />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="92" cy="34" r="10" fill={gold} />
          <polygon points="40,90 70,40 100,90" fill={cream} />
          <polygon points="80,90 100,60 120,90" fill="rgb(var(--color-secondary))" />
        </g>
      );
  }
}

export function Art({
  kind,
  label,
  className = "aspect-[4/3]",
  rounded = "rounded-card",
}: {
  kind: ArtKind | "drink" | "farm" | "fire" | "lounge" | "systems";
  label: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={`relative overflow-hidden bg-gradient-to-br ${bg[kind] ?? bg.farm} ${rounded} ${className}`}
    >
      <svg viewBox="0 0 140 110" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <Glyph kind={kind} />
      </svg>
    </div>
  );
}
