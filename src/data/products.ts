import cbcPart1Thumb from "@/assets/cbc/cbc-part1.png";
import cbcPart2Thumb from "@/assets/cbc/cbc-part2.png";
import selfBlameThumb from "@/assets/self-blame/self-blame-thumb.png";
import twwCard1 from "@/assets/tww/card1-spiral-reset.png";
import twwCard2 from "@/assets/tww/card2-partner-support.png";
import twwCard3 from "@/assets/tww/card3-day-you-find-out.png";
import twwAudio1 from "@/assets/tww/audio1-panic-reset.png";
import twwAudio2 from "@/assets/tww/audio2-night-calm.png";
import twwAudio3 from "@/assets/tww/audio3-hope-without-pressure.png";

export type ProductFile = {
  label: string;
  href: string;
  type: "pdf" | "audio" | "image";
};

export type ProductItem = {
  num?: string;
  badgeLabel?: string;
  title: string;
  tagline?: string;
  oneLiner?: string;
  intro?: string;
  body?: string;
  bullets?: string[];
  bulletsHeading?: string;
  whenToUse?: string[];
  whenToUseInline?: string;
  closing?: string;
  thumbnail?: string;
  /** When set, renders a themed BrandedAssetCard instead of a thumbnail image. */
  assetVariant?: string;
  /** When set, renders a warm illustrated ProductScene as the feature image. */
  sceneVariant?: string;
  file?: ProductFile;
  accent?: "secondary" | "primary";
  available?: boolean;
  duration?: string;
  comingSoonNote?: string;
};

export type ProductSection = {
  id: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  layout: "feature" | "grid";
  items: ProductItem[];
};

export type EditorialCoverContent = {
  eyebrow: string;
  title: string;
  subtitle: string;
  bullets: string[];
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
  heroThumbnails?: string[];
  badges: string[];
  /** Short content used for the designed EditorialCover (hero + listing tile). */
  cover: EditorialCoverContent;
  /** Warm illustrated scene variant for hero + listing tile. */
  scene: string;
  sections: ProductSection[];
};

export const products: Product[] = [
  // ============ CBC ============
  {
    slug: "cbc",
    status: "available",
    title: "Connection Before Conception",
    shortTitle: "Connection Before Conception",
    tagline: "A Free Two-Part Toolkit for Couples Navigating Fertility Treatment",
    oneLiner:
      "A two-part workbook for couples in IVF, to reset the nervous system, rebuild safety, and stay connected through every cycle.",
    heroBlurb:
      "IVF puts your relationship under a kind of pressure nobody prepares you for. You love each other deeply, and still somehow end up feeling alone in the same room. This free two-part toolkit gives you the first tools to change that.",
    thumbnailListing: cbcPart1Thumb,
    heroThumbnails: [cbcPart1Thumb, cbcPart2Thumb],
    badges: ["Free", "2 Parts", "PDF Workbooks"],
    cover: {
      eyebrow: "Free Two-Part Toolkit",
      title: "Connection Before Conception",
      subtitle: "The IVF Couple Reset",
      bullets: [
        "Regulation Reset™",
        "10-Minute Connection Ritual",
        "Safer Words & 2WW Support",
      ],
    },
    scene: "cbc-couple",
    sections: [
      {
        id: "parts",
        layout: "feature",
        items: [
          {
            num: "01",
            badgeLabel: "PART 1",
            title: "The IVF Couple Reset Starter",
            tagline: "Connection Before Conception",
            oneLiner:
              "Quick, practical tools to feel calmer and more connected during fertility treatment, starting today.",
            intro:
              "IVF puts your relationship under a kind of pressure nobody prepares you for. You love each other deeply, and still somehow end up feeling alone in the same room.",
            body: "This free 8-page guide gives you the first tools to change that.",
            bullets: [
              "A 60-second body reset for the moments emotions spike",
              "A simple 10-minute ritual to stay connected during treatment",
              "A language guide for the conversations that usually go sideways",
              "A gentle, honest guide through the two-week wait, including one agreement that makes those fourteen days easier for both of you",
            ],
            closing: "No deep emotional work required. No overwhelm. Just a gentler way to begin.",
            sceneVariant: "cbc-couple",
            file: {
              label: "Download Part 1 Workbook",
              href: "/downloads/cbc/cbc-part1-ivf-couple-reset-starter.pdf",
              type: "pdf",
            },
            accent: "secondary",
            available: true,
          },
          {
            num: "02",
            badgeLabel: "PART 2",
            title: "The Deeper IVF Connection Guide",
            tagline: "Connection Before Conception",
            oneLiner:
              "Understand the patterns, the silences, and what your partner is really carrying, so you can find your way back to each other.",
            intro: "If Part 1 helped you breathe, Part 2 is where the real understanding begins.",
            body: "This free 10-page guide goes beneath the surface of stress and into the emotional patterns that most IVF couples fall into without realising it.",
            bullets: [
              "Which of the four common couple patterns feels most familiar, and what to do about it",
              "What each partner may be silently carrying that they don't know how to say",
              "How to move through conflict before it becomes damage",
              "Practical boundary scripts for handling family pressure",
              "A reflection space for both of you to use, individually or together",
            ],
            closing:
              "Part 2 is for the couple who is ready to stop managing the journey and start truly understanding each other through it.",
            sceneVariant: "cbc-deeper",
            file: {
              label: "Download Part 2 Workbook",
              href: "/downloads/cbc/cbc-part2-deeper-ivf-connection-guide.pdf",
              type: "pdf",
            },
            accent: "primary",
            available: true,
          },
        ],
      },
    ],
  },

  // ============ SELF-BLAME RELEASE ============
  {
    slug: "self-blame-release",
    status: "available",
    title: "Self-Blame Release Worksheet",
    shortTitle: "Self-Blame Release",
    tagline: "You Are Not the Problem.",
    oneLiner:
      "A gentle self-healing tool for women navigating fertility, to release guilt, soften shame, and return to self-compassion.",
    heroBlurb:
      "Some of the hardest words a woman carries through fertility are the ones she whispers to herself. \"It's my fault. My body failed. I should have done more.\" This worksheet is here to soften those words, gently, in your own time.",
    thumbnailListing: selfBlameThumb,
    heroThumbnails: [selfBlameThumb],
    badges: ["Free", "Worksheet", "14 Pages"],
    cover: {
      eyebrow: "Free 14-Page Worksheet",
      title: "Self-Blame Release",
      subtitle: "You Are Not the Problem.",
      bullets: [
        "Release guilt & shame",
        "Body check-ins & prompts",
        "A grounding release ritual",
      ],
    },
    scene: "self-blame",
    sections: [
      {
        id: "worksheet",
        layout: "feature",
        items: [
          {
            num: "01",
            badgeLabel: "WORKSHEET",
            title: "Self-Blame Release Worksheet",
            tagline: "You Are Not the Problem.",
            oneLiner:
              "A gentle tool to release guilt, soften shame & return to yourself.",
            intro:
              "Rooted in nervous system safety, this 14-page guided worksheet takes a woman through six healing parts, from naming what she is blaming herself for, to understanding where that belief came from, what it is costing her, and how to gently release it.",
            body: "It includes reflection prompts, body check-ins, checklists, a release ritual, an optional partner page, and a bonus deeper-reflection section.",
            bulletsHeading: "How it helps",
            bullets: [
              "Regulates the nervous system before any journaling begins",
              "Names and validates pain across TTC, treatment, and pregnancy loss",
              "Traces where the self-blame belief came from",
              "Reveals the cost of blame on body, relationships, and self-worth",
              "Builds self-compassion through guided reflection",
              "Closes with a grounding release ritual",
            ],
            whenToUse: [
              "After a failed IVF or IUI cycle",
              "Following a miscarriage or pregnancy loss",
              "During the Two-Week Wait when anxiety peaks",
              "Any day the body feels like the enemy",
              "Whenever self-blame, guilt, or 'why me' sets in",
            ],
            closing:
              "Part of the STABILIZE Phase of the SaShaktii Inner Bloom Framework.",
            sceneVariant: "self-blame",
            file: {
              label: "Download the Worksheet",
              href: "/downloads/self-blame/sashaktii-self-blame-release-worksheet.pdf",
              type: "pdf",
            },
            accent: "secondary",
            available: true,
          },
        ],
      },
    ],
  },

  // ============ TWO-WEEK WAIT ============
  {
    slug: "two-week-wait",
    status: "available",
    title: "The Two-Week Wait Emotional Survival Kit",
    shortTitle: "Two-Week Wait Kit",
    tagline: "A SaShaktii Emotional Support Kit",
    oneLiner:
      "Everything you need to survive the wait, emotionally, relationally, and day by day.",
    heroBlurb:
      "The two-week wait is one of the most emotionally exposed phases of the fertility journey. Your body is doing something enormous. Your mind is scanning for signs. Your relationship is under quiet pressure. This kit gives you emotional support, structure, and nervous system tools that most people never receive during this phase, written from lived experience, designed for the hardest moments.",
    thumbnailListing: twwCard1,
    heroThumbnails: [twwCard1, twwCard3],
    badges: ["Free", "12-page Kit", "3 Bonus Cards", "3 Guided Audios"],
    cover: {
      eyebrow: "Emotional Support Kit",
      title: "The Two-Week Wait",
      subtitle: "Emotional Survival Kit",
      bullets: [
        "12-Page Main Kit",
        "3 Bonus Cards",
        "3 Guided Audios",
      ],
    },
    scene: "tww-wait",
    sections: [
      // ---- Main Kit ----
      {
        id: "main-kit",
        eyebrow: "The Main Kit",
        heading: "Your complete emotional support companion",
        subheading: "From your planting day to the day you find out.",
        layout: "feature",
        items: [
          {
            badgeLabel: "MAIN KIT",
            title: "The Two-Week Wait Emotional Survival Kit",
            tagline: "12 pages · 3 bonus cards · 3 guided audios",
            oneLiner:
              "Everything you need to survive the wait, emotionally, relationally, and day by day.",
            intro:
              "The two-week wait is one of the most emotionally exposed phases of the fertility journey. Your body is doing something enormous. Your mind is scanning for signs. Your relationship is under quiet pressure. And the world around you has no language for what you are carrying.",
            body: "This kit gives you emotional support, structure, and nervous system tools that most people never receive during this phase. Written from lived experience. Designed for the hardest moments.",
            bulletsHeading: "How it helps",
            bullets: [
              "When panic rises, a five-step Regulation Reset gives your nervous system something to hold onto before the spiral takes over",
              "Day by day, a morning-midday-evening structure that gives each day an emotional shape without requiring you to be okay",
              "For your relationship, language for both of you. What you need. What your partner can actually do. Words for the moments that feel wordless",
            ],
            whenToUse: [
              "Right after your planting day",
              "The moment the wait starts feeling too loud to hold alone",
            ],
            closing:
              "You do not need to feel calm to use this kit. You only need to open it.",
            sceneVariant: "tww-wait",
            file: {
              label: "Download the Main Kit",
              href: "/downloads/tww/tww-main-kit.pdf",
              type: "pdf",
            },
            accent: "primary",
            available: true,
          },
        ],
      },

      // ---- Bonus Cards ----
      {
        id: "bonus-cards",
        eyebrow: "3 Bonus Cards",
        heading: "Quick-reach tools for the hardest moments",
        subheading:
          "Use individually or as part of the complete kit. Keep them on your phone, reach for them when the wait gets loud.",
        layout: "grid",
        items: [
          {
            badgeLabel: "CARD 1 · QUICK-REACH",
            title: "Spiral Reset",
            oneLiner: "When the spiral starts, reach for this, not Google.",
            body: "Five steps that speak to the nervous system before the thinking mind can spiral further. Designed for the exact moment when everything is rising at once and you need something that cuts through the noise fast.",
            whenToUseInline:
              "Mid symptom-checking, in a panic, or caught in a what-if loop. Three minutes.",
            assetVariant: "tww-card-spiral-reset",
            file: {
              label: "Download Card 1",
              href: "/downloads/tww/tww-card1-spiral-reset.pdf",
              type: "pdf",
            },
            accent: "secondary",
            available: true,
          },
          {
            badgeLabel: "CARD 2 · FOR YOUR PARTNER",
            title: "Partner Support",
            oneLiner:
              "What helps. What doesn't. What to say when words feel impossible.",
            body: "Closes the gap between a partner who loves you and a partner who knows what to do. Honest, specific, kind. Written for the person who wants to show up but does not know how.",
            whenToUseInline:
              "When you feel alone in the wait even though your partner is right there.",
            assetVariant: "tww-card-partner-support",
            file: {
              label: "Download Card 2",
              href: "/downloads/tww/tww-card2-partner-support.pdf",
              type: "pdf",
            },
            accent: "primary",
            available: true,
          },
          {
            badgeLabel: "CARD 3 · EMOTIONAL ANCHOR",
            title: "The Day You Find Out",
            oneLiner: "Before the day you find out, read this.",
            body: "Helps you arrive at the biggest single day of the journey with an emotional plan, not for the result, but for yourself. Who you tell first. How you protect your space. How to remember that this day is one day, not your whole story.",
            whenToUseInline:
              "24 to 48 hours before the day you find out. Read it tonight. Keep it close tomorrow.",
            assetVariant: "tww-card-day-you-find-out",
            file: {
              label: "Download Card 3",
              href: "/downloads/tww/tww-card3-day-you-find-out.pdf",
              type: "pdf",
            },
            accent: "secondary",
            available: true,
          },
        ],
      },

      // ---- Guided Audios ----
      {
        id: "audios",
        eyebrow: "3 Guided Audios",
        heading: "Nervous system support for the hardest moments",
        subheading:
          "Language-based inductions, not meditation tracks. They pace your current state first, then create the conditions for regulation, rest, and inner steadiness.",
        layout: "grid",
        items: [
          {
            badgeLabel: "AUDIO 1 · REGULATION INDUCTION",
            title: "5-Minute Panic Reset",
            oneLiner:
              "When panic rises and you cannot think straight, press play. Five minutes. That is all.",
            body: "Meets you exactly where you are, mid-spiral, mid symptom-check, mid what-if, and walks your nervous system back to steadiness without asking you to perform calm you do not have.",
            whenToUseInline:
              "Panic rises suddenly. Press play before the spiral peaks, not after.",
            assetVariant: "tww-audio-panic-reset",
            duration: "≈ 5 min",
            file: {
              label: "Download Audio 1",
              href: "/downloads/tww/tww-audio1-panic-reset.m4a",
              type: "audio",
            },
            accent: "secondary",
            available: true,
          },
          {
            badgeLabel: "AUDIO 2 · SLEEP INDUCTION",
            title: "Night Calm During the Wait",
            oneLiner: "When sleep will not come and the night feels too long, let this carry you.",
            body: "A genuine sleep induction built on leaf-and-floating imagery, language that speaks to the part of the system that already knows how to drift. There is nothing to try.",
            whenToUseInline:
              "You cannot fall asleep. You wake at 2am. Press play lying down, phone face-down after.",
            assetVariant: "tww-audio-night-calm",
            duration: "≈ 12 min",
            file: {
              label: "Download Audio 2",
              href: "/downloads/tww/tww-audio2-night-calm.m4a",
              type: "audio",
            },
            accent: "primary",
            available: true,
          },
          {
            badgeLabel: "AUDIO 3 · BELIEF INSTALLATION",
            title: "Hope Without Pressure",
            oneLiner:
              "This one does not ask you to feel hopeful. It asks you to stay open. That is enough.",
            body: "Does not ask her to believe things will go a certain way. Creates space for fear and hope to coexist, without one cancelling the other.",
            whenToUseInline:
              "Hope feels too dangerous to hold. When positivity feels false and you do not want to perform it.",
            assetVariant: "tww-audio-hope",
            duration: "≈ 15 min",
            file: {
              label: "Download Audio 3",
              href: "/downloads/tww/tww-audio3-hope-without-pressure.m4a",
              type: "audio",
            },
            accent: "secondary",
            available: true,
          },
        ],
      },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

/**
 * Standalone audio tiles shown on the listing page so users can grab a single
 * audio without entering the parent product page. Sourced from TWW so there's
 * a single source of truth, edit there and these update automatically.
 */
export const getStandaloneAudios = () => {
  const tww = getProduct("two-week-wait");
  if (!tww) return [];
  const audioSection = tww.sections.find((s) => s.id === "audios");
  if (!audioSection) return [];
  return audioSection.items
    .filter((it) => it.available && it.file)
    .map((it) => ({
      item: it,
      parentSlug: tww.slug,
      parentTitle: tww.title,
    }));
};
