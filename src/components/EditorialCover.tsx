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
  },
};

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
        className={`flex-1 relative overflow-hidden ${
          compact ? "px-6 py-7" : "px-7 py-8 md:px-10 md:py-12"
        }`}
      >
        {/* Decorative cluster of circles in top-right */}
        <div className={`absolute top-6 right-2 w-24 h-24 rounded-full ${v.decorCircle1} opacity-90`} />
        <div className={`absolute top-20 right-10 w-16 h-16 rounded-full ${v.decorCircle2} opacity-80`} />
        <div className={`absolute top-2 right-16 w-14 h-14 rounded-full ${v.decorCircle3} opacity-70`} />
        <div className={`absolute top-32 right-3 w-10 h-10 rounded-full ${v.decorCircle2} opacity-60`} />

        {/* Lotus watermark — large, faint, off-center */}
        <div className="absolute -bottom-10 -left-10 opacity-[0.05] pointer-events-none">
          <LotusWatermark className={compact ? "w-40 h-40" : "w-56 h-56 md:w-72 md:h-72"} />
        </div>

        {/* Content */}
        <div className={`relative z-10 ${compact ? "max-w-[78%]" : "max-w-[75%]"}`}>
          {eyebrow && (
            <div className={`inline-block ${v.eyebrowBg} px-3.5 py-1.5 rounded-full mb-5 shadow-sm`}>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                {eyebrow}
              </span>
            </div>
          )}

          <h2
            className={`font-heading text-foreground leading-[1.05] tracking-tight mb-4 ${
              compact ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl lg:text-5xl"
            }`}
          >
            {title}
          </h2>

          {/* Decorative divider */}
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
            <ul className={`space-y-2 ${compact ? "mb-4" : "mb-6"}`}>
              {bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs md:text-sm text-foreground/75 leading-snug"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${v.bulletColor} shrink-0 mt-1.5`} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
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
