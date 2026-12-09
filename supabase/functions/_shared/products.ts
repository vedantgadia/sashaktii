// ============================================================
// SERVER-SIDE source of truth for paid products.
// The client can never set the price; it is looked up here by slug.
// File paths point inside the PRIVATE `paid-products` storage bucket.
// ============================================================

export type PaidFile = { label: string; path: string };

export type PaidProduct = {
  title: string;
  amount: number; // paise
  files: PaidFile[];
  /** A paid call booking (no downloadable file; unlocks Calendly instead). */
  isCall?: boolean;
  /** For calls: where she picks her slot after paying (sent in the confirmation email). */
  bookingUrl?: string;
  /** For calls: the refund line used in the confirmation email. */
  refundNote?: string;
};

// The Calendly event for the 45-minute Positive Cycle Plan.
// TODO(before launch): replace with the real 45-minute Calendly event link.
// The page reads the same link from src/data/positiveCyclePlan.ts (PCP_CALENDLY_URL); keep both in step.
export const POSITIVE_CYCLE_PLAN_CALENDLY_URL = "https://calendly.com/sashaktii/30min";

export const PAID_PRODUCTS: Record<string, PaidProduct> = {
  "after-the-crash": {
    title: "After the Crash",
    amount: 49900,
    files: [
      {
        label: "After the Crash, 7-Day Emotional Recovery Program (PDF)",
        path: "after-the-crash/after-the-crash.pdf",
      },
    ],
  },
  "before-we-begin-again": {
    title: "Before We Begin Again",
    amount: 49900,
    files: [
      {
        label: "Before We Begin Again, 5-Day Emotional Preparation Program (PDF)",
        path: "before-we-begin-again/before-we-begin-again.pdf",
      },
    ],
  },
  "together-through-this": {
    title: "Together Through This",
    amount: 49900,
    files: [
      {
        label: "Together Through This, 9 Practices for Couples (PDF)",
        path: "together-through-this/together-through-this.pdf",
      },
    ],
  },
  // Retired: replaced by "positive-cycle-plan". Kept so payments already made
  // for it can still be verified and looked up. Nothing on the site sells it now.
  "discovery-call": {
    title: "Emotional Mapping Call with Archana",
    amount: 49900, // Rs 499 refundable commitment deposit
    files: [],
    isCall: true,
    refundNote: "Your Rs 499 is fully refundable, and it counts towards any program you buy later.",
  },
  "positive-cycle-plan": {
    title: "The Positive Cycle Plan with Archana",
    amount: 249900, // Rs 2,499, non-refundable, does not count towards any program
    files: [],
    isCall: true,
    bookingUrl: POSITIVE_CYCLE_PLAN_CALENDLY_URL,
    refundNote: "The session fee is non-refundable.",
  },
};

export const STORAGE_BUCKET = "paid-products";
