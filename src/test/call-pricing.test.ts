import { describe, it, expect } from "vitest";
import { PAID_PRODUCTS } from "../../supabase/functions/_shared/products";

describe("Emotional Mapping Call price", () => {
  it("charges ₹499 (49900 paise) for the call booking", () => {
    expect(PAID_PRODUCTS["discovery-call"].amount).toBe(49900);
  });
});