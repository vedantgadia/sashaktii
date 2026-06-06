import LotusWatermark from "@/components/LotusWatermark";
import { Heart, Sparkles, Moon } from "lucide-react";

type Theme = {
  bg: string;
  blob1: string;
  blob2: string;
  blob3: string;
  lotusTint: string;
  lotusOpacity: string;
  eyebrow: string;
  motif: "couple" | "solo" | "constellation";
  icon: typeof Heart;
  iconBg: string;
  iconColor: string;
};

const themes: Record<string, Theme> = {
  cbc: {
    bg: "bg-gradient-to-br from-primary/15 via-card to-secondary/15",
    blob1: "bg-primary/40",
    blob2: "bg-secondary/35",
    blob3: "bg-secondary/20",
    lotusTint: "",
    lotusOpacity: "opacity-[0.08]",
    eyebrow: "Two Hearts · One Journey",
    motif: "couple",
    icon: Heart,
    iconBg: "bg-secondary/15 border border-secondary/30",
    iconColor: "text-secondary",
  },
  "self-blame-release": {
    bg: "bg-gradient-to-br from-secondary/12 via-card to-secondary/5",
    blob1: "bg-secondary/40",
    blob2: "bg-secondary/25",
    blob3: "bg-primary/20",
    lotusTint: "",
    lotusOpacity: "opacity-[0.1]",
    eyebrow: "Release · Soften · Return",
    motif: "solo",
    icon: Sparkles,
    iconBg: "bg-secondary/15 border border-secondary/30",
    iconColor: "text-secondary",
  },
  "two-week-wait": {
    bg: "bg-gradient-to-br from-primary/18 via-muted to-secondary/15",
    blob1: "bg-primary/40",
    blob2: "bg-secondary/30",
    blob3: "bg-primary/25",
    lotusTint: "",
    lotusOpacity: "opacity-[0.08]",
    eyebrow: "14 Days · Held Gently",
    motif: "constellation",
    icon: Moon,
    iconBg: "bg-primary/15 border border-primary/30",
    iconColor: "text-primary",
  },
};

type Props = {
  slug: string;
  size?: "tile" | "hero";
  className?: string;
};

export default function BrandedVisual({ slug, size = "tile", className = "" }: Props) {
  const theme = themes[slug] ?? themes.cbc;
  const isHero = size === "hero";
  const IconCmp = theme.icon;

  return (
    <div
      className={`relative overflow-hidden ${theme.bg} ${
        isHero ? "rounded-[2rem]" : "rounded-none"
      } ${className}`}
    >
      {/* Decorative blobs */}
      <div
        className={`absolute -top-16 -right-16 w-56 h-56 md:w-72 md:h-72 rounded-full ${theme.blob1} blur-3xl`}
      />
      <div
        className={`absolute -bottom-20 -left-12 w-64 h-64 md:w-80 md:h-80 rounded-full ${theme.blob2} blur-3xl`}
      />
      <div
        className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full ${theme.blob3} blur-2xl`}
      />

      {/* Motif-specific decorative shapes */}
      {theme.motif === "couple" && (
        <>
          <div className="absolute top-[30%] left-[18%] w-24 h-24 rounded-full bg-primary/20 mix-blend-multiply" />
          <div className="absolute top-[34%] left-[34%] w-24 h-24 rounded-full bg-secondary/25 mix-blend-multiply" />
        </>
      )}
      {theme.motif === "constellation" && (
        <>
          <div className="absolute top-[20%] right-[25%] w-2 h-2 rounded-full bg-foreground/40" />
          <div className="absolute top-[35%] right-[15%] w-1.5 h-1.5 rounded-full bg-foreground/30" />
          <div className="absolute top-[55%] right-[28%] w-2.5 h-2.5 rounded-full bg-secondary/60" />
          <div className="absolute top-[70%] right-[18%] w-1.5 h-1.5 rounded-full bg-foreground/30" />
          <div className="absolute top-[25%] left-[20%] w-1.5 h-1.5 rounded-full bg-primary/50" />
          <div className="absolute top-[60%] left-[15%] w-2 h-2 rounded-full bg-foreground/40" />
        </>
      )}

      {/* Centered lotus */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${theme.lotusOpacity} pointer-events-none`}
      >
        <LotusWatermark
          className={`${isHero ? "w-[70%] h-auto" : "w-[55%] h-auto"} max-w-[420px]`}
        />
      </div>

      {/* Content */}
      <div
        className={`relative h-full flex flex-col ${
          isHero ? "p-8 md:p-12" : "p-5 md:p-6"
        }`}
      >
        {/* Top eyebrow + icon */}
        <div className="flex items-start justify-between">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/85 backdrop-blur-sm shadow-sm`}
          >
            <span className="text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/70">
              {theme.eyebrow}
            </span>
          </div>
          <div
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full ${theme.iconBg} backdrop-blur-sm flex items-center justify-center shadow-sm`}
          >
            <IconCmp
              className={`w-4 h-4 md:w-5 md:h-5 ${theme.iconColor}`}
              fill="currentColor"
            />
          </div>
        </div>

        {/* Centered SaShaktii brand mark */}
        {isHero && (
          <div className="mt-auto pt-6 text-center">
            <p className="font-heading italic text-foreground/70 text-sm md:text-base tracking-wide">
              SaShaktii
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 mt-1">
              Heal Within · Create Together
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
