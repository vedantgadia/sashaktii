import cbcPart1Thumb from "@/assets/cbc/cbc-part1.png";
import cbcPart2Thumb from "@/assets/cbc/cbc-part2.png";
import toolkitSelfBlame from "@/assets/toolkit-self-blame.jpg";
import toolkitTwwGuide from "@/assets/toolkit-tww-guide.jpg";

export type ProductFile = {
  label: string;
  href: string;
  type: "pdf" | "audio" | "image";
};

export type ProductPart = {
  num: string;
  badgeLabel: string;
  title: string;
  tagline: string;
  oneLiner: string;
  intro: string;
  body: string;
  bullets: string[];
  closing: string;
  thumbnail: string;
  file: ProductFile;
  accent: "secondary" | "primary";
};

export type Product = {
  slug: string;
  status: "available" | "coming_soon";
  title: string;
  shortTitle: string;
  tagline: string;
  oneLiner: string;
  heroBlurb: string;
  thumbnailListing: string;
  badges: string[];
  parts: ProductPart[];
};

export const products: Product[] = [
  {
    slug: "cbc",
    status: "available",
    title: "Connection Before Conception",
    shortTitle: "Connection Before Conception",
    tagline: "A Free Two-Part Toolkit for Couples Navigating Fertility Treatment",
    oneLiner:
      "A two-part workbook for couples in IVF — to reset the nervous system, rebuild safety, and stay connected through every cycle.",
    heroBlurb:
      "IVF puts your relationship under a kind of pressure nobody prepares you for. You love each other deeply — and still somehow end up feeling alone in the same room. This free two-part toolkit gives you the first tools to change that.",
    thumbnailListing: cbcPart1Thumb,
    badges: ["Free", "2 Parts", "PDF Workbooks"],
    parts: [
      {
        num: "01",
        badgeLabel: "PART 1",
        title: "The IVF Couple Reset Starter",
        tagline: "Connection Before Conception",
        oneLiner:
          "Quick, practical tools to feel calmer and more connected during fertility treatment — starting today.",
        intro:
          "IVF puts your relationship under a kind of pressure nobody prepares you for. You love each other deeply — and still somehow end up feeling alone in the same room.",
        body: "This free 8-page guide gives you the first tools to change that.",
        bullets: [
          "A 60-second body reset for the moments emotions spike",
          "A simple 10-minute ritual to stay connected during treatment",
          "A language guide for the conversations that usually go sideways",
          "A gentle, honest guide through the two-week wait — including one agreement that makes those fourteen days easier for both of you",
        ],
        closing: "No deep emotional work required. No overwhelm. Just a gentler way to begin.",
        thumbnail: cbcPart1Thumb,
        file: {
          label: "Download Part 1 Workbook",
          href: "/downloads/cbc/cbc-part1-ivf-couple-reset-starter.pdf",
          type: "pdf",
        },
        accent: "secondary",
      },
      {
        num: "02",
        badgeLabel: "PART 2",
        title: "The Deeper IVF Connection Guide",
        tagline: "Connection Before Conception",
        oneLiner:
          "Understand the patterns, the silences, and what your partner is really carrying — so you can find your way back to each other.",
        intro: "If Part 1 helped you breathe — Part 2 is where the real understanding begins.",
        body: "This free 10-page guide goes beneath the surface of stress and into the emotional patterns that most IVF couples fall into without realising it.",
        bullets: [
          "Which of the four common couple patterns feels most familiar — and what to do about it",
          "What each partner may be silently carrying that they don't know how to say",
          "How to move through conflict before it becomes damage",
          "Practical boundary scripts for handling family pressure",
          "A reflection space for both of you to use — individually or together",
        ],
        closing:
          "Part 2 is for the couple who is ready to stop managing the journey and start truly understanding each other through it.",
        thumbnail: cbcPart2Thumb,
        file: {
          label: "Download Part 2 Workbook",
          href: "/downloads/cbc/cbc-part2-deeper-ivf-connection-guide.pdf",
          type: "pdf",
        },
        accent: "primary",
      },
    ],
  },
  {
    slug: "self-blame-release",
    status: "coming_soon",
    title: "Self-Blame Release",
    shortTitle: "Self-Blame Release",
    tagline: "A guided release for the silent self-blame fertility breeds.",
    oneLiner:
      "A guided worksheet to release the silent self-blame that the fertility journey breeds.",
    heroBlurb: "",
    thumbnailListing: toolkitSelfBlame,
    badges: ["Free", "Coming Soon"],
    parts: [],
  },
  {
    slug: "two-week-wait",
    status: "coming_soon",
    title: "Two Week Wait Survival Guide",
    shortTitle: "Two Week Wait",
    tagline: "Daily anchors for the 2WW.",
    oneLiner:
      "Daily anchors, rituals, and reframes to carry you through the 2WW with calm and clarity.",
    heroBlurb: "",
    thumbnailListing: toolkitTwwGuide,
    badges: ["Free", "Coming Soon"],
    parts: [],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
