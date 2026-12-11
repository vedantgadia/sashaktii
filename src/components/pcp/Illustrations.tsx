// Original illustrations for The Positive Cycle Plan page, drawn in the brand colours:
// Teal #3C8D8D, Deep Rose #C44779, Sage #9CAF88, Cream #F5EDE4.

const TEAL = "#3C8D8D";
const ROSE = "#C44779";
const SAGE = "#9CAF88";
const CREAM = "#F5EDE4";

/** A lotus drawn from simple petals. Used on its own and inside the cycle ring. */
export function Lotus({
  className = "",
  petal = ROSE,
  leaf = SAGE,
  x,
  y,
  width,
  height,
}: {
  className?: string;
  petal?: string;
  leaf?: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}) {
  return (
    <svg viewBox="0 0 120 80" x={x} y={y} width={width} height={height} className={className} aria-hidden="true">
      <path d="M8 62 Q60 92 112 62 Q60 74 8 62Z" fill={leaf} opacity="0.55" />
      <path d="M60 66 C40 60 18 48 14 30 C34 32 50 44 60 66Z" fill={petal} opacity="0.45" />
      <path d="M60 66 C80 60 102 48 106 30 C86 32 70 44 60 66Z" fill={petal} opacity="0.45" />
      <path d="M60 66 C46 54 36 36 40 16 C54 26 60 44 60 66Z" fill={petal} opacity="0.7" />
      <path d="M60 66 C74 54 84 36 80 16 C66 26 60 44 60 66Z" fill={petal} opacity="0.7" />
      <path d="M60 66 C52 50 50 28 60 6 C70 28 68 50 60 66Z" fill={petal} />
    </svg>
  );
}

/**
 * The hero illustration: a month drawn as a ring of moon phases around a lotus.
 * One arc of the ring is picked out in rose: "this cycle".
 */
export function CycleRing({ className = "" }: { className?: string }) {
  const phases = 12;
  const r = 118;
  const cx = 160;
  const cy = 160;
  const moons = Array.from({ length: phases }, (_, i) => {
    const a = (i / phases) * Math.PI * 2 - Math.PI / 2;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    // Fraction lit: 0 (new) -> 1 (full) -> 0, around the ring.
    const lit = (1 - Math.cos((i / phases) * Math.PI * 2)) / 2;
    return { x, y, lit, i };
  });
  return (
    <svg viewBox="0 0 320 320" className={className} role="img" aria-label="A month drawn as a ring of moon phases around a lotus">
      <defs>
        <radialGradient id="pcp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={CREAM} stopOpacity="1" />
          <stop offset="70%" stopColor={CREAM} stopOpacity="0.6" />
          <stop offset="100%" stopColor={CREAM} stopOpacity="0" />
        </radialGradient>
        <clipPath id="pcp-moon">
          <circle r="11" />
        </clipPath>
      </defs>
      <circle cx={cx} cy={cy} r="150" fill="url(#pcp-glow)" />
      {/* Ring */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={TEAL} strokeOpacity="0.18" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      {/* "This cycle" arc in rose */}
      <path
        d={`M ${cx + r * Math.cos(-Math.PI / 2)} ${cy + r * Math.sin(-Math.PI / 2)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(Math.PI / 6)} ${cy + r * Math.sin(Math.PI / 6)}`}
        fill="none"
        stroke={ROSE}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Moon phases */}
      {moons.map(({ x, y, lit, i }) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="11" fill={CREAM} stroke={TEAL} strokeOpacity="0.35" strokeWidth="1.2" />
          <g clipPath="url(#pcp-moon)">
            <rect x={-11} y={-11} width={22 * lit} height="22" fill={i < 5 ? ROSE : TEAL} opacity={i < 5 ? 0.75 : 0.55} />
          </g>
        </g>
      ))}
      {/* Centre */}
      <circle cx={cx} cy={cy} r="74" fill="#ffffff" opacity="0.75" />
      <circle cx={cx} cy={cy} r="74" fill="none" stroke={SAGE} strokeOpacity="0.5" strokeWidth="1.5" />
      <Lotus x={cx - 54} y={cy - 40} width={108} height={72} />
    </svg>
  );
}

/** Soft organic blob used behind photos and cards. */
export function Blob({ className = "", color = SAGE }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path
        fill={color}
        d="M44.7,-58.6C57.1,-47.9,65.6,-33.1,69.6,-17C73.6,-0.9,73.1,16.5,65.7,30.2C58.3,43.9,44,53.9,28.4,60.9C12.8,67.9,-4.1,71.9,-20.7,68.5C-37.3,65.1,-53.6,54.3,-63.3,39.4C-73,24.5,-76.1,5.5,-71.7,-11.1C-67.3,-27.7,-55.4,-41.9,-41.3,-52.5C-27.2,-63.1,-13.6,-70.1,1.4,-71.8C16.4,-73.5,32.3,-69.3,44.7,-58.6Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}

/** Gentle wave used to separate sections. `flip` turns it upside down. */
export function Wave({ className = "", color = "currentColor", flip = false }: { className?: string; color?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`block w-full h-8 md:h-12 ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true"
    >
      <path fill={color} d="M0,32 C240,64 480,0 720,24 C960,48 1200,8 1440,28 L1440,60 L0,60 Z" />
    </svg>
  );
}
