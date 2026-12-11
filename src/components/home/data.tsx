import { Heart, BriefcaseMedical, Cloud, Brain, Flower2, Users, Sparkles, Snowflake } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import frameworkStabilize from "@/assets/framework-stabilize.jpg";
import frameworkStrengthen from "@/assets/framework-strengthen.jpg";
import frameworkAlign from "@/assets/framework-align.jpg";
import frameworkBloom from "@/assets/framework-bloom.jpg";

export type FrameworkStep = {
  num: string;
  title: string;
  desc: string;
  image: string;
  color: string;
};

export const frameworkSteps: FrameworkStep[] = [
  {
    num: "01",
    title: "Stabilize",
    desc: "Restore calm and process grief.",
    image: frameworkStabilize,
    color: "from-primary/90",
  },
  {
    num: "02",
    title: "Strengthen",
    desc: "Rebuild resilience and self-trust.",
    image: frameworkStrengthen,
    color: "from-accent/90",
  },
  {
    num: "03",
    title: "Align",
    desc: "Reconnect with your intuition.",
    image: frameworkAlign,
    color: "from-foreground/90",
  },
  {
    num: "04",
    title: "Bloom",
    desc: "Embrace your journey with purpose.",
    image: frameworkBloom,
    color: "from-primary/90",
  },
];

export type WhoCard = {
  icon: JSX.Element;
  title: string;
  caption: string;
  bg: string;
  iconBg: string;
};

export const whoCards: WhoCard[] = [
  {
    icon: <Heart className="w-7 h-7 text-secondary" fill="currentColor" />,
    title: "TTC Journey",
    caption: "For the natural path, carrying the monthly weight of hope and disappointment.",
    bg: "bg-gradient-to-br from-secondary/5 to-card",
    iconBg: "bg-secondary/10",
  },
  {
    icon: <BriefcaseMedical className="w-7 h-7 text-primary" fill="currentColor" />,
    title: "IUI / IVF Cycles",
    caption: "Calm between injections, appointments, and waiting rooms.",
    bg: "bg-gradient-to-br from-primary/5 to-card",
    iconBg: "bg-primary/10",
  },
  {
    icon: <Cloud className="w-7 h-7 text-secondary" fill="currentColor" />,
    title: "Healing from Loss",
    caption: "A gentle space for the bereaved, to honour, grieve, and heal.",
    bg: "bg-gradient-to-br from-secondary/5 to-card",
    iconBg: "bg-secondary/10",
  },
  {
    icon: <Brain className="w-7 h-7 text-primary" fill="currentColor" />,
    title: "Emotionally Exhausted",
    caption: "When the overwhelm takes over and you've stopped feeling like yourself.",
    bg: "bg-gradient-to-br from-primary/5 to-card",
    iconBg: "bg-primary/10",
  },
  {
    icon: <Sparkles className="w-7 h-7 text-secondary" fill="currentColor" />,
    title: "PMOS (previously PCOS)",
    caption: "When your body feels unpredictable, the emotional weight, the self-blame, the uncertainty, the waiting, deserves to be healed too.",
    bg: "bg-gradient-to-br from-secondary/5 to-card",
    iconBg: "bg-secondary/10",
  },
  {
    icon: <Snowflake className="w-7 h-7 text-primary" fill="currentColor" />,
    title: "Egg Freezing",
    caption: "Whether it's a medical need or a personal choice, egg freezing brings up emotions no one prepares you for, and this is a space to process all of them.",
    bg: "bg-gradient-to-br from-primary/5 to-card",
    iconBg: "bg-primary/10",
  },
];

export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
  path: string;
  badge: string;
  badgeBg: string;
  note: string;
};

export const services: Service[] = [
  {
    icon: Heart,
    title: "The Positive Cycle Plan",
    desc: "A private 60-minute session with Archana to find what to change this month, so your next cycle feels different.",
    path: "/positive-cycle-plan",
    badge: "Start Here",
    badgeBg: "bg-secondary text-secondary-foreground",
    note: "₹2,499 · Online",
  },
  {
    icon: Flower2,
    title: "Free Toolkit",
    desc: "Download our comprehensive guide to navigating the emotional weight of fertility.",
    path: "/resources",
    badge: "Free",
    badgeBg: "bg-primary text-primary-foreground",
    note: "Instant download",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Join a circle of women who truly understand what you're going through.",
    path: "/community",
    badge: "New",
    badgeBg: "bg-foreground text-background",
    note: "Safe & private",
  },
];
