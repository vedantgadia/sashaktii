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
};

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
  "discovery-call": {
    title: "Emotional Mapping Call with Archana",
    amount: 49900, // Rs 499 refundable commitment deposit
    files: [],
    isCall: true,
  },
};

export const STORAGE_BUCKET = "paid-products";
