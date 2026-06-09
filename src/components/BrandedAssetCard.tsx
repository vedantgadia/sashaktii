import LotusWatermark from "@/components/LotusWatermark";

/* ============================================================
   ILLUSTRATIONS — richer SVGs, designed not just iconic
   ============================================================ */

const SpiralIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
    <defs>
      <linearGradient id="spiral-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.85" />
        <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.35" />
      </linearGradient>
    </defs>
    {/* Outer concentric guides */}
    <circle cx="100" cy="100" r="78" stroke="hsl(var(--secondary))" strokeOpacity="0.1" strokeWidth="1" fill="none" />
    <circle cx="100" cy="100" r="62" stroke="hsl(var(--secondary))" strokeOpacity="0.1" strokeWidth="1" fill="none" />
    <circle cx="100" cy="100" r="46" stroke="hsl(var(--secondary))" strokeOpacity="0.1" strokeWidth="1" fill="none" />
    {/* Spiral path */}
    <path
      d="M100 100 m0 0
         a4 4 0 1 1 0.1 -0.1
         M100 100
         m-10 -2 a10 10 0 1 1 20 2
         M100 100
         m-22 4 a22 22 0 1 1 44 -4
         M100 100
         m-36 -6 a36 36 0 1 1 72 6
         M100 100
         m-52 8 a52 52 0 1 1 104 -8
         M100 100
         m-70 -10 a70 70 0 1 1 140 10"
      stroke="url(#spiral-grad)"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    {/* Center dot */}
    <circle cx="100" cy="100" r="3" fill="hsl(var(--secondary))" />
  </svg>
);

const PartnerIllustration = () => (
  <svg viewBox="0 0 220 180" className="w-full h-full">
    {/* Single nurturing stem */}
    <path
      d="M110 170 L110 90"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.5"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Stem curving to left leaf */}
    <path
      d="M110 110 Q90 100 75 88"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.5"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Stem curving to right leaf */}
    <path
      d="M110 110 Q130 100 145 88"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.5"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    {/* Left leaf (pink) */}
    <path
      d="M75 88 Q50 60 30 65 Q40 90 75 88 Z"
      fill="hsl(var(--secondary))"
      fillOpacity="0.65"
    />
    {/* Left leaf vein */}
    <path
      d="M75 88 Q55 78 40 70"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.25"
      strokeWidth="0.8"
      fill="none"
    />
    {/* Right leaf (green) */}
    <path
      d="M145 88 Q170 60 190 65 Q180 90 145 88 Z"
      fill="hsl(var(--primary))"
      fillOpacity="0.65"
    />
    {/* Right leaf vein */}
    <path
      d="M145 88 Q165 78 180 70"
      stroke="hsl(var(--foreground))"
      strokeOpacity="0.25"
      strokeWidth="0.8"
      fill="none"
    />
    {/* Top bud */}
    <ellipse cx="110" cy="80" rx="6" ry="10" fill="hsl(var(--foreground))" fillOpacity="0.55" />
    <ellipse cx="110" cy="78" rx="4" ry="7" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    {/* Small ground accents */}
    <circle cx="100" cy="170" r="1.5" fill="hsl(var(--foreground))" fillOpacity="0.3" />
    <circle cx="120" cy="170" r="1.5" fill="hsl(var(--foreground))" fillOpacity="0.3" />
  </svg>
);

const SunriseIllustration = () => (
  <svg viewBox="0 0 220 180" className="w-full h-full" fill="none">
    {/* Sun */}
    <circle cx="110" cy="105" r="34" fill="hsl(var(--secondary))" fillOpacity="0.7" />
    <circle cx="110" cy="105" r="44" stroke="hsl(var(--secondary))" strokeOpacity="0.25" strokeWidth="1.5" fill="none" />
    {/* Rays */}
    {[10, 40, 70, 100, 130, 160, 190, 220, 250].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 110 + Math.cos(rad) * 50;
      const y1 = 105 + Math.sin(rad) * 50;
      const x2 = 110 + Math.cos(rad) * 64;
      const y2 = 105 + Math.sin(rad) * 64;
      return (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="hsl(var(--secondary))"
          strokeOpacity="0.6"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      );
    })}
    {/* Horizon line */}
    <line x1="10" y1="148" x2="210" y2="148" stroke="hsl(var(--foreground))" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 5" />
    {/* Tiny ground hill */}
    <path d="M0 160 Q60 145 110 160 T220 160 L220 180 L0 180 Z" fill="hsl(var(--primary))" fillOpacity="0.15" />
  </svg>
);

const WaveformIllustration = () => {
  // Generate a sine-ish bar visualizer
  const bars = Array.from({ length: 28 }, (_, i) => {
    const t = i / 27;
    // Two superimposed sines for organic feel
    const h = 18 + Math.abs(Math.sin(t * Math.PI * 2.5)) * 32 + Math.abs(Math.cos(t * Math.PI * 5)) * 16;
    return { x: 12 + i * 6.5, h };
  });
  return (
    <svg viewBox="0 0 200 100" className="w-full h-full">
      {bars.map((b, i) => (
        <rect
          key={i}
          x={b.x}
          y={50 - b.h / 2}
          width="3.5"
          height={b.h}
          rx="2"
          fill="hsl(var(--secondary))"
          fillOpacity={0.55 + (i % 3) * 0.12}
        />
      ))}
    </svg>
  );
};

const MoonStarsIllustration = () => (
  <svg viewBox="0 0 220 200" className="w-full h-full">
    {/* Glow halo */}
    <circle cx="115" cy="100" r="58" fill="#FBF7DA" fillOpacity="0.08" />
    <circle cx="115" cy="100" r="50" fill="#FBF7DA" fillOpacity="0.12" />
    {/* Crescent moon */}
    <circle cx="110" cy="100" r="42" fill="#FBF5DC" />
    <circle cx="125" cy="92" r="40" fill="hsl(var(--primary))" />
    {/* Stars varied */}
    <circle cx="40" cy="55" r="2" fill="#FBF7DA" />
    <circle cx="180" cy="40" r="1.8" fill="#FBF7DA" fillOpacity="0.85" />
    <circle cx="195" cy="135" r="2.6" fill="#FBF7DA" />
    <circle cx="25" cy="150" r="1.5" fill="#FBF7DA" fillOpacity="0.7" />
    <circle cx="60" cy="170" r="1.2" fill="#FBF7DA" fillOpacity="0.6" />
    <circle cx="170" cy="170" r="1.7" fill="#FBF7DA" fillOpacity="0.85" />
    <circle cx="200" cy="78" r="1" fill="#FBF7DA" fillOpacity="0.6" />
    <circle cx="15" cy="100" r="1.5" fill="#FBF7DA" fillOpacity="0.5" />
    {/* Sparkle stars (cross-shape) */}
    <g transform="translate(50, 30)" stroke="#FBF7DA" strokeWidth="1" opacity="0.7">
      <line x1="-4" y1="0" x2="4" y2="0" />
      <line x1="0" y1="-4" x2="0" y2="4" />
    </g>
    <g transform="translate(190, 100)" stroke="#FBF7DA" strokeWidth="1" opacity="0.6">
      <line x1="-3" y1="0" x2="3" y2="0" />
      <line x1="0" y1="-3" x2="0" y2="3" />
    </g>
  </svg>
);

const ButterflyIllustration = () => (
  <svg viewBox="0 0 220 200" className="w-full h-full">
    {/* Body */}
    <ellipse cx="110" cy="100" rx="2.5" ry="42" fill="hsl(var(--foreground))" fillOpacity="0.65" />
    {/* Upper wings */}
    <path d="M107 80 Q60 40 35 80 Q40 110 107 100 Z" fill="hsl(var(--secondary))" fillOpacity="0.65" />
    <path d="M113 80 Q160 40 185 80 Q180 110 113 100 Z" fill="hsl(var(--secondary))" fillOpacity="0.65" />
    {/* Lower wings */}
    <path d="M107 108 Q70 138 65 158 Q90 142 110 125 Z" fill="hsl(var(--secondary))" fillOpacity="0.45" />
    <path d="M113 108 Q150 138 155 158 Q130 142 110 125 Z" fill="hsl(var(--secondary))" fillOpacity="0.45" />
    {/* Wing details — small dots */}
    <circle cx="65" cy="75" r="4" fill="hsl(var(--foreground))" fillOpacity="0.15" />
    <circle cx="155" cy="75" r="4" fill="hsl(var(--foreground))" fillOpacity="0.15" />
    <circle cx="50" cy="90" r="2.5" fill="hsl(var(--foreground))" fillOpacity="0.12" />
    <circle cx="170" cy="90" r="2.5" fill="hsl(var(--foreground))" fillOpacity="0.12" />
    {/* Antennae */}
    <path d="M108 70 Q103 55 96 50" stroke="hsl(var(--foreground))" strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M112 70 Q117 55 124 50" stroke="hsl(var(--foreground))" strokeOpacity="0.55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="96" cy="50" r="2" fill="hsl(var(--foreground))" fillOpacity="0.55" />
    <circle cx="124" cy="50" r="2" fill="hsl(var(--foreground))" fillOpacity="0.55" />
  </svg>
);

/* ============================================================
   VARIANT CONFIGS
   ============================================================ */

type VariantConfig = {
  bg: string;
  title: string;
  subtitle: string;
  topLabel: string;
  illustration: React.ReactNode;
  textColor: string;
  topLabelColor: string;
  subtitleColor: string;
  accentBar: string;
  isDark?: boolean;
  brandColor: string;
};

const variants: Record<string, VariantConfig> = {
  "tww-card-spiral-reset": {
    bg: "bg-[#F4EFE6]",
    title: "Spiral Reset",
    subtitle: "When the spiral starts — reach for this.",
    topLabel: "BONUS CARD 1 · QUICK-REACH",
    illustration: <SpiralIllustration />,
    textColor: "text-foreground",
    topLabelColor: "text-secondary",
    subtitleColor: "text-foreground/70",
    accentBar: "bg-secondary",
    brandColor: "text-foreground/55",
  },
  "tww-card-partner-support": {
    bg: "bg-[#EFF1EC]",
    title: "Partner Support",
    subtitle: "What helps. What doesn't. What to say.",
    topLabel: "BONUS CARD 2 · FOR YOUR PARTNER",
    illustration: <PartnerIllustration />,
    textColor: "text-foreground",
    topLabelColor: "text-primary",
    subtitleColor: "text-foreground/70",
    accentBar: "bg-primary",
    brandColor: "text-foreground/55",
  },
  "tww-card-day-you-find-out": {
    bg: "bg-[#F5EBE6]",
    title: "The Day You Find Out",
    subtitle: "Before — read this. After — keep it close.",
    topLabel: "BONUS CARD 3 · EMOTIONAL ANCHOR",
    illustration: <SunriseIllustration />,
    textColor: "text-foreground",
    topLabelColor: "text-secondary",
    subtitleColor: "text-foreground/70",
    accentBar: "bg-secondary",
    brandColor: "text-foreground/55",
  },
  "tww-audio-panic-reset": {
    bg: "bg-gradient-to-br from-[#F4D9DD] via-[#F2E5DC] to-[#EED9C8]",
    title: "5-Minute Panic Reset",
    subtitle: "Press play. Five minutes. That is all.",
    topLabel: "AUDIO 1 · REGULATION",
    illustration: <WaveformIllustration />,
    textColor: "text-foreground",
    topLabelColor: "text-secondary",
    subtitleColor: "text-foreground/70",
    accentBar: "bg-secondary",
    brandColor: "text-foreground/55",
  },
  "tww-audio-night-calm": {
    bg: "bg-gradient-to-br from-[#1F3A33] via-[#234A41] to-[#0F2622]",
    title: "Night Calm",
    subtitle: "For when the night feels too long.",
    topLabel: "AUDIO 2 · SLEEP INDUCTION",
    illustration: <MoonStarsIllustration />,
    textColor: "text-primary-foreground",
    topLabelColor: "text-primary-foreground/75",
    subtitleColor: "text-primary-foreground/80",
    accentBar: "bg-secondary/60",
    isDark: true,
    brandColor: "text-primary-foreground/55",
  },
  "tww-audio-hope": {
    bg: "bg-gradient-to-br from-[#F5DDDC] via-[#EFE3D6] to-[#E8DCC9]",
    title: "Hope Without Pressure",
    subtitle: "It asks you to stay open. That is enough.",
    topLabel: "AUDIO 3 · BELIEF",
    illustration: <ButterflyIllustration />,
    textColor: "text-foreground",
    topLabelColor: "text-secondary",
    subtitleColor: "text-foreground/70",
    accentBar: "bg-secondary",
    brandColor: "text-foreground/55",
  },
};

/* ============================================================
   COMPONENT
   ============================================================ */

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

  if (orientation === "landscape") {
    return (
      <div className={`relative overflow-hidden rounded-2xl ${cfg.bg} ${className}`}>
        {/* Left accent */}
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${cfg.accentBar}`} />

        {/* Lotus very faint */}
        <div className="absolute -bottom-12 -right-12 opacity-[0.05] pointer-events-none">
          <LotusWatermark
            className={`w-40 h-40 ${cfg.isDark ? "[&_*]:!text-primary-foreground" : ""}`}
          />
        </div>

        <div className="relative grid grid-cols-[40%_60%] h-full">
          {/* Left: illustration */}
          <div className="relative flex items-center justify-center p-4">
            <div className="w-full h-full max-w-[160px] max-h-[160px]">{cfg.illustration}</div>
          </div>

          {/* Right: text */}
          <div className="relative pr-5 py-5 flex flex-col justify-between">
            <div>
              <p
                className={`text-[9px] md:text-[10px] font-bold uppercase tracking-[0.18em] ${cfg.topLabelColor} mb-2`}
              >
                {cfg.topLabel}
              </p>
              <h3
                className={`font-heading text-lg md:text-xl ${cfg.textColor} leading-tight mb-2`}
              >
                {cfg.title}
              </h3>
              <p
                className={`text-[11px] md:text-xs font-heading italic ${cfg.subtitleColor} leading-snug`}
              >
                "{cfg.subtitle}"
              </p>
            </div>
            <p
              className={`text-[9px] italic ${cfg.brandColor} tracking-wide mt-3 font-heading`}
            >
              SaShaktii · Heal Within
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Portrait — tightened for square aspect (compact bonus cards)
  return (
    <div className={`relative overflow-hidden rounded-2xl ${cfg.bg} ${className} flex flex-col`}>
      {/* Top accent */}
      <div className={`h-1 ${cfg.accentBar}`} />

      {/* Lotus faint */}
      <div className="absolute bottom-0 right-0 opacity-[0.05] pointer-events-none translate-x-1/4 translate-y-1/4">
        <LotusWatermark
          className={`w-32 h-32 ${cfg.isDark ? "[&_*]:!text-primary-foreground" : ""}`}
        />
      </div>

      {/* Top label */}
      <div className="px-4 pt-3.5">
        <p
          className={`text-[9px] font-bold uppercase tracking-[0.15em] ${cfg.topLabelColor} truncate`}
        >
          {cfg.topLabel}
        </p>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center px-2 py-1 min-h-[80px]">
        <div className="w-full max-w-[140px] aspect-square">{cfg.illustration}</div>
      </div>

      {/* Title + subtitle pinned to bottom */}
      <div className="px-4 pb-4">
        <h3
          className={`font-heading text-sm md:text-base ${cfg.textColor} leading-tight mb-1`}
        >
          {cfg.title}
        </h3>
        <p
          className={`text-[10px] font-heading italic ${cfg.subtitleColor} leading-snug line-clamp-2`}
        >
          "{cfg.subtitle}"
        </p>
      </div>
    </div>
  );
}
