## Goal

The current site sells "emotional support" — passive, generic, indistinguishable from every other fertility wellness page. The strategy doc reframes SaShaktii around one core insight the site is missing entirely:

> The day you conceive does not heal the trauma of failed cycles. Time is the only non-renewable resource. You will spend the next 6 months waiting anyway — who do you want to become while you wait?

This plan rewires the homepage and Work With Me page to demonstrate that problem.

---

## 1. SEO & Meta (`index.html`)

- **Title:** `SaShaktii — You Don't Have to Pause Your Life While Waiting to Become a Mother`
- **Description:** `Archana Khemka, ICF MCC Certified Mentor. For women & couples in fertility struggles who are done surviving — and ready to heal, live, and love while they wait. This is not tips. This is transformation.`
- Update OG + Twitter title/description to match.

## 2. Homepage Hero Rewrite (`src/pages/Index.tsx`)

Keep current split layout + Archana image. Replace text only:

- **Headline:** *You've been trying so hard to get pregnant. Has anyone asked you how you're actually **living**?* (italic accent on "living" in pink/secondary)
- **Sub-headline:** *You are not broken. You are exhausted. And you deserve more than just another protocol, another app, another "just relax" from someone who has never walked this road.*
- Keep single CTA: "Book a Discovery Call".

## 3. New Section — "The Question Nobody Is Asking You"

Insert **between hero and the "You Are Not Alone" quote bubbles** (highest-conversion placement per doc).

- Eyebrow: `THE REAL QUESTION`
- Headline: *Everyone is asking **WHEN**. Nobody is asking **HOW**.* (WHEN/HOW emphasized)
- Body: *The day you get a positive test does not erase the trauma of every negative one. Women who conceive in chronic stress carry that nervous-system dysregulation into pregnancy. Into labour. Into how they hold their baby. The healing is not something you do after. It is something you do now. Time is the only thing you cannot get back. You will spend the next 6 months waiting. What you CAN choose is **who you become while you wait**.*
- Visual: large editorial type on muted/cream background, lotus watermark, no CTA (this is the emotional anchor).

## 4. New Section — "Either Way, You Win"

Insert **right after** the new section above, as a visual two-column promise box.

```text
┌─────────────────────────────┬─────────────────────────────┐
│  IF YOU CONCEIVE TODAY      │  IF IT TAKES MORE TIME      │
│                             │                             │
│  You enter pregnancy        │  You live those months      │
│  healed, regulated, ready.  │  fully — not in survival    │
│  Not traumatised.           │  mode, not in a waiting     │
│                             │  room. Alive.               │
│                             │                             │
│  Your relationship stays    │  Your relationship stays    │
│  intact. YOU stay intact.   │  intact. YOU stay intact.   │
└─────────────────────────────┴─────────────────────────────┘
           EITHER WAY — YOU WIN TODAY.
```

Two cards (pink + sage tints from existing palette), a centered footer line `EITHER WAY — YOU WIN TODAY.` in display type. Stacks vertically on mobile.

## 5. New Section — "What This Is NOT" Disclaimer Box

Insert **before the Founder's Story** (builds trust right before the personal narrative).

- Eyebrow: `BEFORE YOU READ FURTHER`
- Headline: *Let me be clear about what this is **not**.*
- Bulleted list with X icons:
  - This is NOT medical advice.
  - This is NOT a fertility treatment.
  - This is NOT a list of foods, yoga poses, or supplements.
  - This is NOT another person telling you to "just relax."
  - This is NOT a promise that you will get pregnant.
- Closing paragraph: *What this **IS**: A structured, evidence-based emotional transformation journey for women and couples navigating fertility — using nervous-system regulation, EFT, Ho'oponopono, and relationship healing. Stay with your doctor. What I offer works alongside your medical treatment. Because no doctor can heal what the waiting has done to your nervous system, your sense of self, or your relationship.*
- Style: prominent bordered card, off-white background, X icons in muted tone, IS-paragraph emphasized.

## 6. Founder's Story Section — Rewrite

Replace generic copy with the messy, human version. Keep the existing image + layout.

- Eyebrow: `WHY ARCHANA`
- Heading: keep "Archana Khemka"
- Body (3 short paragraphs):
  1. *I spent 4 years trying to become a mother. One failed cycle. Another. Then another. I know the silence of the bathroom after a negative test. I know what it costs a marriage. I know what a Marwari woman hears at every family gathering.*
  2. *I am also a mother of twins. A former finance professor. An ICF MCC certified mentor — the highest credential in the coaching profession. I did not build SaShaktii from a textbook. I built it from the floor I once sat on, wondering if I would ever feel like myself again.*
  3. *What I learned: the day you conceive does not heal the trauma of every cycle that failed. And the way you conceive — in stress, in fear, in survival mode — follows you into pregnancy and into how you mother your child. So we heal **now**. Not after.*
- Keep the existing "Read Archana's Full Story" CTA.

## 7. Out of scope (explicitly not touching)

- Webinar page (Part 3) — skipped per request.
- Doctor pitch / Priority table (Parts 4–5) — skipped per request.
- Pricing display — deferred.
- Framework, Testimonials, FAQ, marquees — left as-is.
- Other routes (Contact, Compatibility Check, Free Resources, etc.).

---

## Technical notes

- All text changes live in `src/pages/Index.tsx`, and `index.html`.
- New sections reuse existing design tokens (`bg-muted`, `bg-card`, `text-secondary` for pink italic, `text-primary` for sage), `LotusWatermark`, `framer-motion` `fadeInUp`/`stagger`.
- No new dependencies, no schema changes, no edge-function changes.
- Memories `features/offer-ladder` and `style/layout-patterns` will need updating after build to reflect new tier names and the new section order.