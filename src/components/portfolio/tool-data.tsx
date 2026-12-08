import TOOL_PATHS from "./tool-paths";

/** Coral asterisk used as a recurring decorative mark across the site. */
export function AsteriskMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <line x1="12" y1="3" x2="12" y2="21" />
        <line x1="4.2" y1="7.5" x2="19.8" y2="16.5" />
        <line x1="19.8" y1="7.5" x2="4.2" y2="16.5" />
      </g>
    </svg>
  );
}

export interface ToolEntry {
  name: string;
  slug: string;
  /** accent colour used for hover glows */
  brand: string;
  /** official app-icon tile background */
  tileBg: string;
  /** the original app icon (official colours) */
  Tile: (props: { className?: string }) => React.ReactElement;
}

/* ————— Adobe CC app tiles — official colours, lettermark set in Inter ————— */

const INTER_STACK = "var(--font-inter), ui-sans-serif, system-ui, sans-serif";

function letterTile(bg: string, fg: string, label: string) {
  return function LetterTile({ className }: { className?: string }) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
        <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="5" fill={bg} />
        <text
          x="12"
          y="12.4"
          textAnchor="middle"
          dominantBaseline="central"
          fill={fg}
          fontSize="10.4"
          fontWeight={700}
          letterSpacing="-0.4"
          style={{ fontFamily: INTER_STACK }}
        >
          {label}
        </text>
      </svg>
    );
  };
}

/** Figma glyph — the real five-shape mark in official brand colours. */
export function FigmaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 38 57"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="currentColor"
    >
      <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" />
    </svg>
  );
}

/** Figma on its white app tile. */
function FigmaTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <rect
        x="0.75"
        y="0.75"
        width="22.5"
        height="22.5"
        rx="5"
        fill="#ffffff"
        stroke="#e8e8ea"
        strokeWidth="1"
      />
      <g transform="translate(7.05 4.5) scale(0.26)">
        <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" />
      </g>
    </svg>
  );
}

/** CapCut — the original mark, white on its black app tile. */
function CapCutTile({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className}>
      <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="5" fill="#000000" />
      <g transform="translate(5.35 5.4) scale(0.55)">
        <path fill="#ffffff" d={TOOL_PATHS.capcut} />
      </g>
    </svg>
  );
}

export const TOOLS: ToolEntry[] = [
  {
    name: "Premiere Pro",
    slug: "adobepremierepro",
    brand: "#9999FF",
    tileBg: "#00005B",
    Tile: letterTile("#00005B", "#9999FF", "Pr"),
  },
  {
    name: "After Effects",
    slug: "adobeaftereffects",
    brand: "#9999FF",
    tileBg: "#00005B",
    Tile: letterTile("#00005B", "#9999FF", "Ae"),
  },
  {
    name: "Photoshop",
    slug: "adobephotoshop",
    brand: "#31A8FF",
    tileBg: "#001E36",
    Tile: letterTile("#001E36", "#31A8FF", "Ps"),
  },
  {
    name: "Illustrator",
    slug: "adobeillustrator",
    brand: "#FF9A00",
    tileBg: "#330000",
    Tile: letterTile("#330000", "#FF9A00", "Il"),
  },
  { name: "Figma", slug: "figma", brand: "#A259FF", tileBg: "#ffffff", Tile: FigmaTile },
  { name: "CapCut", slug: "capcut", brand: "#111111", tileBg: "#000000", Tile: CapCutTile },
];

export const TOOL_BRANDS: Record<string, string> = Object.fromEntries(
  TOOLS.map((t) => [t.slug, t.brand])
);
