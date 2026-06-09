import LotusWatermark from "@/components/LotusWatermark";

type Variant = {
  topBar: string;
  bottomBar: string;
  eyebrowBg: string;
  subtitleColor: string;
  dividerBg: string;
  bulletColor: string;
  decorCircle1: string;
  decorCircle2: string;
  decorCircle3: string;
  ornamentColor: string;
  pullQuote: string;
};

const variants: Record<string, Variant> = {
  cbc: {
    topBar: "bg-primary",
    bottomBar: "bg-secondary",
    eyebrowBg: "bg-primary text-primary-foreground",
    subtitleColor: "text-secondary",
    dividerBg: "bg-secondary",
    bulletColor: "bg-secondary",
    decorCircle1: "bg-secondary/25",
    decorCircle2: "bg-primary/20",
    decorCircle3: "bg-secondary/15",
    ornamentColor: "text-secondary/60",
    pullQuote: "Two Hearts · One Journey",
  },
  "self-blame-release": {
    topBar: "bg-secondary",
    bottomBar: "bg-primary/70",
    eyebrowBg: "bg-secondary text-secondary-foreground",
    subtitleColor: "text-secondary",
    dividerBg: "bg-secondary",
    bulletColor: "bg-secondary",
    decorCircle1: "bg-secondary/22",
    decorCircle2: "bg-secondary/15",
    decorCircle3: "bg-primary/15",
    ornamentColor: "text-secondary/60",
    pullQuote: "Release · Soften · Return",
  },
  "two-week-wait": {
    topBar: "bg-primary",
    bottomBar: "bg-secondary/80",
    eyebrowBg: "bg-secondary text-secondary-foreground",
    subtitleColor: "text-primary",
    dividerBg: "bg-primary",
    bulletColor: "bg-primary",
    decorCircle1: "bg-primary/22",
    decorCircle2: "bg-secondary/22",
    decorCircle3: "bg-primary/12",
    ornamentColor: "text-primary/60",
    pullQuote: "14 Days · Held Gently",
  },
};

/* Decorative botanical ornament — leafy flourish */
const Ornament = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 24" className={className} fill="none">
    {/* Left flourish */}
    <path
      d="M2 12 Q40 12 70 12"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
    />
    {/* Left leaf */}
    <path
      d="M62 12 Q66 4 76 6 Q72 14 62 12 Z"
      fill="currentColor"
      opacity="0.6"
    />
    {/* Center dot cluster */}
    <circle cx="92" cy="12" r="2" fill="currentColor" opacity="0.7" />
    <circle cx="100" cy="12" r="3" fill="currentColor" />
    <circle cx="108" cy="12" r="2" fill="currentColor" opacity="0.7" />
    {/* Right leaf */}
    <path
      d="M138 12 Q134 4 124 6 Q128 14 138 12 Z"
      fill="currentColor"
      opacity="0.6"
    />
    {/* Right flourish */}
    <path
      d="M198 12 Q160 12 130 12"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
    />
  </svg>
);

type Props = {
  variant: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  className?: string;
  compact?: boolean;
};

export default function EditorialCover({
  variant,
  eyebrow,
  title,
  subtitle,
  bullets,
  className = "",
  compact = false,
}: Props) {
  const v = variants[variant] ?? variants.cbc;

  return (
    <div
      className={`relative bg-[#F4EFE6] rounded-3xl overflow-hidden shadow-xl border border-border/40 flex flex-col ${className}`}
    >
      {/* Top accent bar */}
      <div className={`h-2 ${v.topBar}`} />

      {/* Body */}
      <div
        className={`flex-1 relative overflow-hidden flex flex-col ${
          compact ? "px-6 py-6" : "px-7 py-8 md:px-10 md:py-10"
        }`}
      >
        {/* Decorative cluster of circles in top-right */}
        <div className={`absolute top-6 right-2 w-24 h-24 rounded-full ${v.decorCircle1} opacity-90`} />
        <div className={`absolute top-20 right-10 w-16 h-16 rounded-full ${v.decorCircle2} opacity-80`} />
        <div className={`absolute top-2 right-16 w-14 h-14 rounded-full ${v.decorCircle3} opacity-70`} />

        {/* Large central lotus — the dominant decorative element */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <LotusWatermark
            className={`opacity-[0.07] ${compact ? "w-[75%] h-auto" : "w-[80%] h-auto"} max-w-[420px]`}
          />
        </div>

        {/* TOP CONTENT — title block */}
        <div className={`relative z-10 ${compact ? "max-w-[78%]" : "max-w-[78%]"}`}>
          {eyebrow && (
            <div className={`inline-block ${v.eyebrowBg} px-3.5 py-1.5 rounded-full mb-5 shadow-sm`}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                {eyebrow}
              </span>
            </div>
          )}

          <h2
            className={`font-heading text-foreground leading-[1.05] tracking-tight mb-4 ${
              compact ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl lg:text-[2.75rem]"
            }`}
          >
            {title}
          </h2>

          <div className={`h-[3px] w-12 ${v.dividerBg} mb-5 rounded-full`} />

          {subtitle && (
            <p
              className={`font-heading italic ${v.subtitleColor} leading-snug ${
                compact ? "text-base mb-5" : "text-lg md:text-xl mb-6"
              }`}
            >
              {subtitle}
            </p>
          )}

          {bullets && bullets.length > 0 && (
            <ul className="space-y-2">
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2.5 text-xs md:text-sm text-foreground/75 leading-snug whitespace-nowrap"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${v.bulletColor} shrink-0`} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* SPACER */}
        <div className="flex-1 min-h-[24px]" />

        {/* BOTTOM ORNAMENT + PULL QUOTE */}
        <div className="relative z-10 text-center pt-2">
          <Ornament className={`w-32 h-3 mx-auto mb-3 ${v.ornamentColor}`} />
          <p
            className={`font-heading italic ${v.subtitleColor} text-sm tracking-wide`}
          >
            {v.pullQuote}
          </p>
        </div>
      </div>

      {/* Footer with brand mark */}
      <div className="relative px-6 py-3 bg-foreground/[0.03] border-t border-border/40 flex items-center justify-between">
        <p className="text-[10px] italic text-foreground/60 tracking-wide font-heading">
          SaShaktii · Heal Within. Create Together.
        </p>
        <p className="text-[9px] text-foreground/40 uppercase tracking-widest font-semibold">
          Free Guide
        </p>
      </div>

      {/* Bottom accent bar */}
      <div className={`h-2 ${v.bottomBar}`} />
    </div>
  );
}
