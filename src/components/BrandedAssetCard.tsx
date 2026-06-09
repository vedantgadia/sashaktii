import LotusWatermark from "@/components/LotusWatermark";

type VariantConfig = {
  bg: string;
  blob1: string;
  blob2: string;
  blob3?: string;
  caption: string;
  captionColor: string;
  lotusOpacity: string;
  illustration: React.ReactNode;
  isDark?: boolean;
};

/* ============ ILLUSTRATIONS ============ */

const SpiralIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-2/5 h-auto" fill="none">
    <path
      d="M100 100 m-4 0 a4 4 0 1 1 8 0 a4 4 0 1 1 -8 0
         M100 100 m-14 -2 a14 14 0 1 1 28 2
         M100 100 m-26 4 a26 26 0 1 1 52 -4
         M100 100 m-40 -6 a40 40 0 1 1 80 6
         M100 100 m-56 8 a56 56 0 1 1 112 -8"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="text-secondary/80"
    />
  </svg>
);

const PartnerIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-3/5 h-auto">
    <circle cx="80" cy="100" r="42" className="fill-secondary/40" />
    <circle cx="120" cy="100" r="42" className="fill-primary/40" />
    <circle cx="100" cy="100" r="22" className="fill-foreground/10" />
  </svg>
);

const SunriseIllustration = () => (
  <svg viewBox="0 0 200 160" className="w-3/5 h-auto" fill="none">
    {/* sun */}
    <circle cx="100" cy="90" r="32" className="fill-secondary/60" />
    {/* rays */}
    {[0, 30, 60, 90, 120, 150, 180].map((angle) => {
      const rad = (angle * Math.PI) / 180;
      const x1 = 100 + Math.cos(rad) * 42;
      const y1 = 90 - Math.sin(rad) * 42;
      const x2 = 100 + Math.cos(rad) * 56;
      const y2 = 90 - Math.sin(rad) * 56;
      return (
        <line
          key={angle}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="text-secondary/70"
        />
      );
    })}
    {/* horizon */}
    <line
      x1="20"
      y1="130"
      x2="180"
      y2="130"
      stroke="currentColor"
      strokeWidth="2"
      strokeDasharray="4 6"
      className="text-foreground/30"
    />
  </svg>
);

const WaveformIllustration = () => (
  <svg viewBox="0 0 220 100" className="w-3/4 h-auto" fill="none">
    <path
      d="M0 50 L25 50 L32 30 L40 70 L48 18 L58 82 L66 35 L74 65 L82 48 L92 52 L104 28 L114 72 L124 40 L132 60 L142 48 L154 52 L166 35 L178 65 L188 50 L220 50"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-secondary"
    />
    <path
      d="M0 50 L220 50"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="2 4"
      className="text-secondary/30"
    />
  </svg>
);

const MoonStarsIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-3/5 h-auto">
    {/* crescent moon */}
    <circle cx="105" cy="100" r="44" fill="#FEF9E7" />
    <circle cx="120" cy="92" r="42" className="fill-primary" />
    {/* stars */}
    <circle cx="40" cy="55" r="2" fill="#FEF9E7" opacity="0.9" />
    <circle cx="160" cy="40" r="1.5" fill="#FEF9E7" opacity="0.7" />
    <circle cx="172" cy="140" r="2.5" fill="#FEF9E7" opacity="0.9" />
    <circle cx="30" cy="150" r="1.5" fill="#FEF9E7" opacity="0.6" />
    <circle cx="55" cy="170" r="1.2" fill="#FEF9E7" opacity="0.5" />
    <circle cx="155" cy="170" r="1.5" fill="#FEF9E7" opacity="0.7" />
    <circle cx="180" cy="80" r="1" fill="#FEF9E7" opacity="0.5" />
  </svg>
);

const ButterflyIllustration = () => (
  <svg viewBox="0 0 200 200" className="w-3/5 h-auto">
    {/* body */}
    <ellipse cx="100" cy="100" rx="3" ry="36" className="fill-foreground/60" />
    {/* upper wings */}
    <path
      d="M97 80 Q60 50 45 90 Q50 105 97 95 Z"
      className="fill-secondary/60"
    />
    <path
      d="M103 80 Q140 50 155 90 Q150 105 103 95 Z"
      className="fill-secondary/60"
    />
    {/* lower wings */}
    <path
      d="M97 105 Q70 130 70 145 Q90 135 100 120 Z"
      className="fill-secondary/40"
    />
    <path
      d="M103 105 Q130 130 130 145 Q110 135 100 120 Z"
      className="fill-secondary/40"
    />
    {/* antennae */}
    <path
      d="M99 70 Q95 55 90 50"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      className="text-foreground/60"
    />
    <path
      d="M101 70 Q105 55 110 50"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      className="text-foreground/60"
    />
  </svg>
);

/* ============ VARIANT THEMES ============ */

const variants: Record<string, VariantConfig> = {
  "tww-card-spiral-reset": {
    bg: "bg-gradient-to-br from-secondary/25 via-card to-secondary/10",
    blob1: "bg-secondary/30",
    blob2: "bg-secondary/15",
    caption: "Pause · Breathe · Reset",
    captionColor: "text-secondary",
    lotusOpacity: "opacity-[0.06]",
    illustration: <SpiralIllustration />,
  },
  "tww-card-partner-support": {
    bg: "bg-gradient-to-br from-primary/20 via-card to-secondary/15",
    blob1: "bg-primary/30",
    blob2: "bg-secondary/25",
    caption: "You · Together · Your Partner",
    captionColor: "text-primary",
    lotusOpacity: "opacity-[0.06]",
    illustration: <PartnerIllustration />,
  },
  "tww-card-day-you-find-out": {
    bg: "bg-gradient-to-br from-secondary/20 via-card to-primary/10",
    blob1: "bg-secondary/30",
    blob2: "bg-primary/20",
    caption: "One day · Not your whole story",
    captionColor: "text-secondary",
    lotusOpacity: "opacity-[0.06]",
    illustration: <SunriseIllustration />,
  },
  "tww-audio-panic-reset": {
    bg: "bg-gradient-to-br from-secondary/22 via-card to-secondary/10",
    blob1: "bg-secondary/35",
    blob2: "bg-secondary/20",
    caption: "Press play · 5 minutes",
    captionColor: "text-secondary",
    lotusOpacity: "opacity-[0.05]",
    illustration: <WaveformIllustration />,
  },
  "tww-audio-night-calm": {
    bg: "bg-gradient-to-br from-primary to-foreground",
    blob1: "bg-primary/40",
    blob2: "bg-foreground/30",
    blob3: "bg-secondary/20",
    caption: "For the night that feels too long",
    captionColor: "text-primary-foreground/80",
    lotusOpacity: "opacity-[0.04]",
    illustration: <MoonStarsIllustration />,
    isDark: true,
  },
  "tww-audio-hope": {
    bg: "bg-gradient-to-br from-secondary/18 via-card to-primary/12",
    blob1: "bg-secondary/30",
    blob2: "bg-primary/20",
    caption: "Stay open · That is enough",
    captionColor: "text-secondary",
    lotusOpacity: "opacity-[0.06]",
    illustration: <ButterflyIllustration />,
  },
};

type Props = {
  variant: string;
  className?: string;
};

export default function BrandedAssetCard({ variant, className = "" }: Props) {
  const config = variants[variant];
  if (!config) return null;

  return (
    <div className={`relative overflow-hidden ${config.bg} ${className}`}>
      {/* Decorative blobs */}
      <div className={`absolute -top-12 -right-12 w-48 h-48 rounded-full ${config.blob1} blur-3xl`} />
      <div className={`absolute -bottom-16 -left-10 w-56 h-56 rounded-full ${config.blob2} blur-3xl`} />
      {config.blob3 && (
        <div className={`absolute top-1/3 right-1/4 w-32 h-32 rounded-full ${config.blob3} blur-2xl`} />
      )}

      {/* Lotus watermark */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${config.lotusOpacity} pointer-events-none`}
      >
        <LotusWatermark className={`w-[55%] h-auto max-w-[240px] ${config.isDark ? "[&_*]:!text-primary-foreground" : ""}`} />
      </div>

      {/* Center illustration */}
      <div className="absolute inset-0 flex items-center justify-center">
        {config.illustration}
      </div>

      {/* Caption pinned to bottom */}
      <div className="absolute bottom-4 left-0 right-0 px-4 text-center">
        <p
          className={`text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.22em] ${config.captionColor}`}
        >
          {config.caption}
        </p>
      </div>
    </div>
  );
}
