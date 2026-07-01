import LotusWatermark from "@/components/LotusWatermark";

/* ============================================================
   Warm, human-centered illustrated scenes, one per product/part.
   Brand palette only (secondary pink, primary green, warm cream).
   ============================================================ */

const Petal = ({
  x,
  y,
  rotate = 0,
  scale = 1,
  color,
  opacity = 0.7,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  color: string;
  opacity?: number;
}) => (
  <path
    d="M0 0 C7 -9 7 -18 0 -24 C-7 -18 -7 -9 0 0 Z"
    fill={color}
    opacity={opacity}
    transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
  />
);

const Sparkle = ({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
    <line x1="-5" y1="0" x2="5" y2="0" />
    <line x1="0" y1="-5" x2="0" y2="5" />
  </g>
);

const Heart = ({ x, y, s = 1, color, opacity = 1 }: { x: number; y: number; s?: number; color: string; opacity?: number }) => (
  <path
    d="M0 6 C-7 -5 -22 1 -22 12 C-22 24 0 36 0 36 C0 36 22 24 22 12 C22 1 7 -5 0 6 Z"
    fill={color}
    opacity={opacity}
    transform={`translate(${x} ${y}) scale(${s})`}
  />
);

/* ---- Woman bust silhouette ---- */
const Woman = ({
  cx,
  color,
  hairColor,
  tilt = 0,
}: {
  cx: number;
  color: string;
  hairColor: string;
  tilt?: number;
}) => (
  <g transform={`translate(${cx} 0) rotate(${tilt} 0 250)`}>
    {/* shoulders / bust */}
    <path d={`M-66 330 C-66 256 -34 234 0 234 C34 234 66 256 66 330 Z`} fill={color} />
    {/* neck */}
    <rect x="-12" y="196" width="24" height="34" rx="10" fill={color} />
    {/* hair backdrop */}
    <path d="M-40 168 Q-34 104 0 104 Q34 104 40 168 Q44 132 0 122 Q-44 132 -40 168 Z" fill={hairColor} />
    {/* head */}
    <circle cx="0" cy="166" r="34" fill={color} />
    {/* hair crown */}
    <path d="M-36 158 Q-30 116 0 116 Q30 116 36 158 Q20 138 0 138 Q-20 138 -36 158 Z" fill={hairColor} opacity="0.85" />
  </g>
);

/* ============================================================
   SCENES
   ============================================================ */

const SelfBlameScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {/* warm glow */}
    <circle cx="180" cy="200" r="135" fill="hsl(var(--secondary))" opacity="0.07" />
    <circle cx="180" cy="200" r="95" fill="hsl(var(--secondary))" opacity="0.06" />
    {/* woman */}
    <g transform="translate(0 24)">
      <Woman cx={180} color="hsl(var(--secondary) / 0.55)" hairColor="hsl(var(--foreground) / 0.35)" />
      {/* glowing heart at chest */}
      <Heart x={180} y={250} s={1.1} color="hsl(var(--secondary))" opacity={0.9} />
      <Heart x={180} y={250} s={0.6} color="#FBEAD2" opacity={0.9} />
    </g>
    {/* rising petals (release) */}
    <Petal x={92} y={150} rotate={-30} scale={1.1} color="hsl(var(--secondary) / 0.7)" />
    <Petal x={120} y={96} rotate={-10} scale={0.9} color="hsl(var(--primary) / 0.55)" />
    <Petal x={250} y={150} rotate={28} scale={1.1} color="hsl(var(--secondary) / 0.6)" />
    <Petal x={236} y={96} rotate={12} scale={0.85} color="hsl(var(--primary) / 0.5)" />
    <Petal x={70} y={210} rotate={-46} scale={0.8} color="hsl(var(--secondary) / 0.5)" />
    <Petal x={290} y={210} rotate={46} scale={0.8} color="hsl(var(--secondary) / 0.5)" />
    <Sparkle x={110} y={64} s={1} color="hsl(var(--secondary))" />
    <Sparkle x={262} y={70} s={0.8} color="hsl(var(--primary))" />
  </svg>
);

const CbcCoupleScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <circle cx="180" cy="210" r="140" fill="hsl(var(--primary))" opacity="0.05" />
    {/* two figures leaning toward each other */}
    <g transform="translate(0 30)">
      <Woman cx={116} color="hsl(var(--secondary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" tilt={12} />
      <Woman cx={244} color="hsl(var(--primary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" tilt={-12} />
      {/* heart between them */}
      <Heart x={180} y={150} s={1.15} color="hsl(var(--secondary))" opacity={0.85} />
      <Heart x={180} y={150} s={0.62} color="#FBEAD2" opacity={0.9} />
    </g>
    <Sparkle x={78} y={96} s={0.9} color="hsl(var(--secondary))" />
    <Sparkle x={286} y={104} s={0.9} color="hsl(var(--primary))" />
    <Petal x={60} y={210} rotate={-40} scale={0.8} color="hsl(var(--secondary) / 0.5)" />
    <Petal x={300} y={210} rotate={40} scale={0.8} color="hsl(var(--primary) / 0.5)" />
  </svg>
);

const CbcDeeperScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <circle cx="180" cy="180" r="130" fill="hsl(var(--primary))" opacity="0.05" />
    {/* two figures side by side, facing forward */}
    <g transform="translate(0 6)">
      <Woman cx={142} color="hsl(var(--secondary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" />
      <Woman cx={218} color="hsl(var(--primary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" />
      {/* heart above */}
      <Heart x={180} y={120} s={0.9} color="hsl(var(--secondary))" opacity={0.85} />
    </g>
    {/* shared roots / growth below */}
    <g stroke="hsl(var(--primary) / 0.5)" strokeWidth="2.5" strokeLinecap="round" fill="none">
      <path d="M180 330 L180 360" />
      <path d="M180 344 Q150 350 138 372" />
      <path d="M180 344 Q210 350 222 372" />
      <path d="M180 356 Q165 360 158 376" />
      <path d="M180 356 Q195 360 202 376" />
    </g>
    {/* little leaves on roots */}
    <Petal x={138} y={372} rotate={-60} scale={0.7} color="hsl(var(--primary) / 0.6)" />
    <Petal x={222} y={372} rotate={60} scale={0.7} color="hsl(var(--secondary) / 0.55)" />
  </svg>
);

const TwwWaitScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    {/* soft glow */}
    <circle cx="180" cy="210" r="140" fill="hsl(var(--primary))" opacity="0.05" />
    {/* sun (left) */}
    <g>
      <circle cx="70" cy="96" r="22" fill="hsl(var(--secondary) / 0.6)" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
        const r = (a * Math.PI) / 180;
        return (
          <line
            key={a}
            x1={70 + Math.cos(r) * 28}
            y1={96 + Math.sin(r) * 28}
            x2={70 + Math.cos(r) * 36}
            y2={96 + Math.sin(r) * 36}
            stroke="hsl(var(--secondary) / 0.55)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
    </g>
    {/* crescent moon (right) */}
    <g>
      <circle cx="292" cy="92" r="22" fill="hsl(var(--primary) / 0.55)" />
      <circle cx="300" cy="86" r="18" fill="hsl(var(--card))" />
      <circle cx="320" cy="120" r="1.8" fill="hsl(var(--primary) / 0.6)" />
      <circle cx="270" cy="64" r="1.5" fill="hsl(var(--primary) / 0.5)" />
    </g>
    {/* arc of "days" dots between sun and moon */}
    {Array.from({ length: 9 }).map((_, i) => {
      const t = i / 8;
      const x = 70 + t * 222;
      const y = 96 - Math.sin(t * Math.PI) * 34;
      return <circle key={i} cx={x} cy={y} r={i === 4 ? 3.2 : 2.2} fill="hsl(var(--secondary) / 0.4)" />;
    })}
    {/* woman with hands resting over belly */}
    <g transform="translate(0 40)">
      <Woman cx={180} color="hsl(var(--primary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" />
      {/* hands cradling lower belly */}
      <path
        d="M148 300 Q180 322 212 300 Q210 314 180 322 Q150 314 148 300 Z"
        fill="hsl(var(--secondary) / 0.7)"
      />
      {/* tiny seed of hope */}
      <circle cx="180" cy="300" r="5" fill="#FBEAD2" />
    </g>
  </svg>
);

// After the Crash: a woman steadying herself, finding solid ground again.
const CrashGroundScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <circle cx="180" cy="200" r="130" fill="hsl(var(--secondary))" opacity="0.06" />
    {/* woman, head bowed slightly (tilt) */}
    <g transform="translate(0 30)">
      <Woman cx={180} color="hsl(var(--secondary) / 0.5)" hairColor="hsl(var(--foreground) / 0.34)" tilt={6} />
      <Heart x={180} y={250} s={0.85} color="hsl(var(--secondary))" opacity={0.8} />
      <Heart x={180} y={250} s={0.48} color="#FBEAD2" opacity={0.9} />
    </g>
    {/* solid ground line */}
    <line x1="46" y1="330" x2="314" y2="330" stroke="hsl(var(--foreground))" strokeOpacity="0.28" strokeWidth="2.5" strokeLinecap="round" />
    {/* small sprout rising from the ground */}
    <g stroke="hsl(var(--primary) / 0.6)" strokeWidth="2.5" strokeLinecap="round" fill="none">
      <path d="M180 330 L180 300" />
    </g>
    <Petal x={172} y={300} rotate={-55} scale={0.7} color="hsl(var(--primary) / 0.6)" />
    <Petal x={188} y={300} rotate={55} scale={0.7} color="hsl(var(--secondary) / 0.55)" />
    {/* two small grounding stones */}
    <circle cx="120" cy="336" r="5" fill="hsl(var(--foreground) / 0.2)" />
    <circle cx="240" cy="336" r="6" fill="hsl(var(--foreground) / 0.18)" />
    <Sparkle x={98} y={120} s={0.8} color="hsl(var(--secondary))" />
    <Sparkle x={266} y={132} s={0.7} color="hsl(var(--primary))" />
  </svg>
);

// Before We Begin Again: a woman facing the dawn, ready to step forward.
const BeginAgainScene = () => {
  const rays = [200, 220, 240, 260, 280, 300, 320, 340].map((a, i) => {
    const rad = (a * Math.PI) / 180;
    return (
      <line
        key={i}
        x1={180 + Math.cos(rad) * 66}
        y1={150 + Math.sin(rad) * 66}
        x2={180 + Math.cos(rad) * 88}
        y2={150 + Math.sin(rad) * 88}
        stroke="hsl(var(--secondary) / 0.4)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    );
  });
  return (
    <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
      {/* rising sun of a new cycle */}
      {rays}
      <circle cx="180" cy="150" r="52" fill="hsl(var(--secondary) / 0.5)" />
      <circle cx="180" cy="150" r="52" fill="none" stroke="hsl(var(--secondary) / 0.3)" strokeWidth="2" />
      {/* woman before the light */}
      <g transform="translate(0 42)">
        <Woman cx={180} color="hsl(var(--primary) / 0.55)" hairColor="hsl(var(--foreground) / 0.34)" />
      </g>
      {/* threshold ground */}
      <path d="M0 322 Q90 306 180 320 T360 322 L360 380 L0 380 Z" fill="hsl(var(--primary))" fillOpacity="0.14" />
      <Sparkle x={96} y={92} s={0.8} color="hsl(var(--secondary))" />
      <Sparkle x={262} y={104} s={0.7} color="hsl(var(--secondary))" />
    </svg>
  );
};

// Together Through This: two figures side by side, a shared anchor between them.
const TogetherCoupleScene = () => (
  <svg viewBox="0 0 360 380" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
    <circle cx="180" cy="200" r="140" fill="hsl(var(--primary))" opacity="0.05" />
    {/* two figures side by side */}
    <g transform="translate(0 26)">
      <Woman cx={132} color="hsl(var(--secondary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" />
      <Woman cx={228} color="hsl(var(--primary) / 0.5)" hairColor="hsl(var(--foreground) / 0.32)" />
      {/* connecting arc between them (their bond) */}
      <path d="M150 250 Q180 232 210 250" stroke="hsl(var(--foreground) / 0.3)" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* shared anchor heart with a small flame glow */}
      <Heart x={180} y={262} s={1.05} color="hsl(var(--secondary))" opacity={0.85} />
      <Heart x={180} y={262} s={0.58} color="#FBEAD2" opacity={0.95} />
      <circle cx="180" cy="250" r="14" fill="hsl(var(--secondary) / 0.15)" />
    </g>
    <Sparkle x={92} y={112} s={0.85} color="hsl(var(--secondary))" />
    <Sparkle x={272} y={120} s={0.85} color="hsl(var(--primary))" />
  </svg>
);

/* ============================================================
   CONFIG + WRAPPER
   ============================================================ */

type SceneCfg = {
  bg: string;
  blob1: string;
  blob2: string;
  scene: React.ReactNode;
};

const scenes: Record<string, SceneCfg> = {
  "self-blame": {
    bg: "bg-gradient-to-br from-[#F7E6E4] via-[#F3EADF] to-[#EFDFD2]",
    blob1: "bg-secondary/15",
    blob2: "bg-primary/10",
    scene: <SelfBlameScene />,
  },
  "cbc-couple": {
    bg: "bg-gradient-to-br from-[#F4E6EA] via-[#EFEBDF] to-[#E7EFE7]",
    blob1: "bg-secondary/15",
    blob2: "bg-primary/12",
    scene: <CbcCoupleScene />,
  },
  "cbc-deeper": {
    bg: "bg-gradient-to-br from-[#E7EFE7] via-[#EFEBDF] to-[#F4E6EA]",
    blob1: "bg-primary/15",
    blob2: "bg-secondary/12",
    scene: <CbcDeeperScene />,
  },
  "tww-wait": {
    bg: "bg-gradient-to-br from-[#F6E7DC] via-[#F1E8DD] to-[#E8EDE0]",
    blob1: "bg-secondary/14",
    blob2: "bg-primary/12",
    scene: <TwwWaitScene />,
  },
  "crash-ground": {
    bg: "bg-gradient-to-br from-[#F5E3E2] via-[#EFE6DC] to-[#E7EBDF]",
    blob1: "bg-secondary/16",
    blob2: "bg-primary/12",
    scene: <CrashGroundScene />,
  },
  "begin-again": {
    bg: "bg-gradient-to-br from-[#F7EADD] via-[#F1EBDE] to-[#E8EEE0]",
    blob1: "bg-secondary/14",
    blob2: "bg-primary/14",
    scene: <BeginAgainScene />,
  },
  "together-couple": {
    bg: "bg-gradient-to-br from-[#F3E6EA] via-[#EEEADE] to-[#E6EFE8]",
    blob1: "bg-secondary/15",
    blob2: "bg-primary/13",
    scene: <TogetherCoupleScene />,
  },
};

type Props = {
  variant: string;
  className?: string;
};

export default function ProductScene({ variant, className = "" }: Props) {
  const cfg = scenes[variant];
  if (!cfg) return null;

  return (
    <div className={`relative overflow-hidden ${cfg.bg} ${className}`}>
      {/* soft blobs */}
      <div className={`absolute -top-12 -right-10 w-44 h-44 rounded-full ${cfg.blob1} blur-3xl`} />
      <div className={`absolute -bottom-16 -left-12 w-52 h-52 rounded-full ${cfg.blob2} blur-3xl`} />
      {/* lotus echo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
        <LotusWatermark className="w-[78%] h-auto max-w-[360px]" />
      </div>
      {/* scene */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="w-full h-full max-w-[420px]">{cfg.scene}</div>
      </div>
    </div>
  );
}
