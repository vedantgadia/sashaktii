import LotusWatermark from "@/components/LotusWatermark";
import { Play } from "lucide-react";

/* ============================================================
   ILLUSTRATIONS — bold, centered, fill the frame. No text.
   viewBox 240x240, motif fills ~80%.
   ============================================================ */

const SpiralIllustration = () => {
  // Smooth Archimedean spiral
  const cx = 120;
  const cy = 120;
  const turns = 3.4;
  const pts = 140;
  let d = "";
  for (let i = 0; i <= pts; i++) {
    const t = (i / pts) * turns * 2 * Math.PI;
    const r = 7 + (t / (turns * 2 * Math.PI)) * 82;
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    d += i === 0 ? `M${x.toFixed(1)} ${y.toFixed(1)}` : ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {/* Breathing rings */}
      <circle cx="120" cy="120" r="96" fill="none" stroke="hsl(var(--secondary))" strokeOpacity="0.1" strokeWidth="2" />
      <circle cx="120" cy="120" r="72" fill="none" stroke="hsl(var(--secondary))" strokeOpacity="0.14" strokeWidth="2" />
      <circle cx="120" cy="120" r="48" fill="none" stroke="hsl(var(--secondary))" strokeOpacity="0.18" strokeWidth="2" />
      {/* Spiral */}
      <path d={d} fill="none" stroke="hsl(var(--secondary))" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.85" />
      <circle cx="120" cy="120" r="6" fill="hsl(var(--secondary))" />
    </svg>
  );
};

const PartnerIllustration = () => (
  <svg viewBox="0 0 240 240" className="w-full h-full">
    {/* Stem */}
    <path d="M120 210 L120 110" stroke="hsl(var(--foreground))" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
    <path d="M120 150 Q92 138 72 118" stroke="hsl(var(--foreground))" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M120 150 Q148 138 168 118" stroke="hsl(var(--foreground))" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
    {/* Left leaf (pink) */}
    <path d="M72 118 Q36 78 14 88 Q26 122 72 118 Z" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    <path d="M72 118 Q48 104 26 94" stroke="hsl(var(--foreground))" strokeOpacity="0.2" strokeWidth="1.2" fill="none" />
    {/* Right leaf (green) */}
    <path d="M168 118 Q204 78 226 88 Q214 122 168 118 Z" fill="hsl(var(--primary))" fillOpacity="0.7" />
    <path d="M168 118 Q192 104 214 94" stroke="hsl(var(--foreground))" strokeOpacity="0.2" strokeWidth="1.2" fill="none" />
    {/* Bud / bloom on top */}
    <ellipse cx="120" cy="96" rx="11" ry="18" fill="hsl(var(--foreground))" fillOpacity="0.4" />
    <ellipse cx="120" cy="92" rx="7" ry="13" fill="hsl(var(--secondary))" fillOpacity="0.8" />
    <circle cx="120" cy="84" r="4" fill="hsl(var(--secondary))" />
  </svg>
);

const SunriseIllustration = () => {
  const rays = [200, 215, 230, 245, 260, 275, 290, 305, 320, 335].map((a, i) => {
    const rad = (a * Math.PI) / 180;
    const x1 = 120 + Math.cos(rad) * 56;
    const y1 = 132 + Math.sin(rad) * 56;
    const x2 = 120 + Math.cos(rad) * 76;
    const y2 = 132 + Math.sin(rad) * 76;
    return (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(var(--secondary))" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
    );
  });
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {rays}
      {/* Sun */}
      <circle cx="120" cy="132" r="46" fill="hsl(var(--secondary))" fillOpacity="0.7" />
      <circle cx="120" cy="132" r="46" fill="none" stroke="hsl(var(--secondary))" strokeOpacity="0.3" strokeWidth="2" />
      {/* Layered hills */}
      <path d="M0 178 Q70 158 120 174 T240 178 L240 240 L0 240 Z" fill="hsl(var(--primary))" fillOpacity="0.16" />
      <path d="M0 200 Q90 180 170 198 T240 200 L240 240 L0 240 Z" fill="hsl(var(--primary))" fillOpacity="0.28" />
    </svg>
  );
};

const WaveformIllustration = () => {
  const bars = Array.from({ length: 22 }, (_, i) => {
    const t = i / 21;
    const h = 30 + Math.abs(Math.sin(t * Math.PI * 2.2)) * 90 + Math.abs(Math.cos(t * Math.PI * 4.5)) * 38;
    return { x: 26 + i * 8.6, h };
  });
  return (
    <svg viewBox="0 0 240 240" className="w-full h-full">
      {/* soft halo */}
      <circle cx="120" cy="120" r="92" fill="hsl(var(--secondary))" fillOpacity="0.06" />
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={120 - b.h / 2}
          width="4.5"
          height={b.h}
          rx="2.5"
          fill="hsl(var(--secondary))"
          fillOpacity={0.5 + (i % 3) * 0.16}
        />
      ))}
    </svg>
  );
};

const MoonStarsIllustration = () => (
  <svg viewBox="0 0 240 240" className="w-full h-full">
    {/* Glow */}
    <circle cx="128" cy="118" r="74" fill="#FBF7DA" fillOpacity="0.06" />
    <circle cx="128" cy="118" r="60" fill="#FBF7DA" fillOpacity="0.1" />
    {/* Crescent */}
    <circle cx="120" cy="120" r="50" fill="#FBF5DC" />
    <circle cx="138" cy="110" r="47" fill="hsl(var(--primary))" />
    {/* Stars */}
    <circle cx="46" cy="58" r="2.4" fill="#FBF7DA" />
    <circle cx="200" cy="46" r="2" fill="#FBF7DA" fillOpacity="0.85" />
    <circle cx="214" cy="150" r="3" fill="#FBF7DA" />
    <circle cx="30" cy="170" r="1.8" fill="#FBF7DA" fillOpacity="0.7" />
    <circle cx="70" cy="196" r="1.5" fill="#FBF7DA" fillOpacity="0.6" />
    <circle cx="190" cy="194" r="2" fill="#FBF7DA" fillOpacity="0.85" />
    <circle cx="222" cy="92" r="1.4" fill="#FBF7DA" fillOpacity="0.6" />
    {/* Sparkles */}
    <g transform="translate(58,36)" stroke="#FBF7DA" strokeWidth="1.4" opacity="0.75" strokeLinecap="round">
      <line x1="-5" y1="0" x2="5" y2="0" />
      <line x1="0" y1="-5" x2="0" y2="5" />
    </g>
    <g transform="translate(208,118)" stroke="#FBF7DA" strokeWidth="1.2" opacity="0.6" strokeLinecap="round">
      <line x1="-4" y1="0" x2="4" y2="0" />
      <line x1="0" y1="-4" x2="0" y2="4" />
    </g>
  </svg>
);

const ButterflyIllustration = () => (
  <svg viewBox="0 0 240 240" className="w-full h-full">
    {/* Body */}
    <ellipse cx="120" cy="120" rx="3.5" ry="52" fill="hsl(var(--foreground))" fillOpacity="0.6" />
    {/* Upper wings */}
    <path d="M116 96 Q58 44 26 92 Q34 130 116 122 Z" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    <path d="M124 96 Q182 44 214 92 Q206 130 124 122 Z" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    {/* Lower wings */}
    <path d="M116 128 Q72 168 64 196 Q98 176 119 150 Z" fill="hsl(var(--secondary))" fillOpacity="0.48" />
    <path d="M124 128 Q168 168 176 196 Q142 176 121 150 Z" fill="hsl(var(--secondary))" fillOpacity="0.48" />
    {/* Wing dots */}
    <circle cx="66" cy="86" r="6" fill="hsl(var(--foreground))" fillOpacity="0.14" />
    <circle cx="174" cy="86" r="6" fill="hsl(var(--foreground))" fillOpacity="0.14" />
    <circle cx="48" cy="104" r="3.5" fill="hsl(var(--foreground))" fillOpacity="0.12" />
    <circle cx="192" cy="104" r="3.5" fill="hsl(var(--foreground))" fillOpacity="0.12" />
    {/* Antennae */}
    <path d="M117 82 Q110 60 100 52" stroke="hsl(var(--foreground))" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M123 82 Q130 60 140 52" stroke="hsl(var(--foreground))" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="100" cy="52" r="2.6" fill="hsl(var(--foreground))" fillOpacity="0.5" />
    <circle cx="140" cy="52" r="2.6" fill="hsl(var(--foreground))" fillOpacity="0.5" />
  </svg>
);

/* ============================================================
   VARIANT CONFIGS — background + illustration only
   ============================================================ */

type Cfg = {
  bg: string;
  illo: React.ReactNode;
  decor1: string;
  decor2: string;
  isDark?: boolean;
  isAudio?: boolean;
};

const variants: Record<string, Cfg> = {
  "tww-card-spiral-reset": {
    bg: "bg-gradient-to-br from-[#F6E4E7] via-[#F2E8DF] to-[#EFDED2]",
    illo: <SpiralIllustration />,
    decor1: "bg-secondary/15",
    decor2: "bg-secondary/10",
  },
  "tww-card-partner-support": {
    bg: "bg-gradient-to-br from-[#E6EFE8] via-[#EFEDE2] to-[#F3E6E2]",
    illo: <PartnerIllustration />,
    decor1: "bg-primary/15",
    decor2: "bg-secondary/12",
  },
  "tww-card-day-you-find-out": {
    bg: "bg-gradient-to-br from-[#F7E6DE] via-[#F3E9DD] to-[#ECEAD9]",
    illo: <SunriseIllustration />,
    decor1: "bg-secondary/15",
    decor2: "bg-primary/12",
  },
  "tww-audio-panic-reset": {
    bg: "bg-gradient-to-br from-[#F4D9DD] via-[#F2E5DC] to-[#EED9C8]",
    illo: <WaveformIllustration />,
    decor1: "bg-secondary/18",
    decor2: "bg-secondary/12",
    isAudio: true,
  },
  "tww-audio-night-calm": {
    bg: "bg-gradient-to-br from-[#22433B] via-[#27524735] to-[#0F2622]",
    illo: <MoonStarsIllustration />,
    decor1: "bg-primary/25",
    decor2: "bg-secondary/15",
    isDark: true,
    isAudio: true,
  },
  "tww-audio-hope": {
    bg: "bg-gradient-to-br from-[#F5DDDC] via-[#EFE3D6] to-[#E8DCC9]",
    illo: <ButterflyIllustration />,
    decor1: "bg-secondary/16",
    decor2: "bg-primary/12",
    isAudio: true,
  },
};

type Props = {
  variant: string;
  orientation?: "portrait" | "landscape";
  className?: string;
};

export default function BrandedAssetCard({
  variant,
  orientation = "portrait",
  className = "",
}: Props) {
  const cfg = variants[variant];
  if (!cfg) return null;

  // Illustration scale: landscape a touch smaller relative to frame
  const illoSize = orientation === "landscape" ? "w-[58%] max-w-[150px]" : "w-[72%] max-w-[180px]";

  return (
    // NOTE: no `relative` here — the call site passes `absolute inset-0` so this
    // fills its aspect wrapper. (Having both `relative` and `absolute` lets Tailwind's
    // `relative` win, collapsing the card to zero height.)
    <div className={`overflow-hidden ${cfg.bg} ${className}`}>
      {/* Soft decorative blobs */}
      <div className={`absolute -top-10 -right-8 w-32 h-32 rounded-full ${cfg.decor1} blur-2xl`} />
      <div className={`absolute -bottom-12 -left-8 w-36 h-36 rounded-full ${cfg.decor2} blur-2xl`} />

      {/* Faint lotus watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
        <LotusWatermark
          className={`w-[80%] h-auto max-w-[200px] ${cfg.isDark ? "[&_*]:!text-primary-foreground" : ""}`}
        />
      </div>

      {/* Centered illustration */}
      <div className="absolute inset-0 flex items-center justify-center p-3">
        <div className={`${illoSize} aspect-square`}>{cfg.illo}</div>
      </div>

      {/* Play affordance for audios */}
      {cfg.isAudio && (
        <div className="absolute bottom-3 right-3">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md ${
              cfg.isDark ? "bg-primary-foreground/90" : "bg-secondary"
            }`}
          >
            <Play
              className={`w-4 h-4 ml-0.5 ${cfg.isDark ? "text-primary" : "text-secondary-foreground"}`}
              fill="currentColor"
            />
          </div>
        </div>
      )}
    </div>
  );
}
