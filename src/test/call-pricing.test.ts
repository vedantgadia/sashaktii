import { describe, it, expect } from "vitest";
import { PAID_PRODUCTS, POSITIVE_CYCLE_PLAN_CALENDLY_URL } from "../../supabase/functions/_shared/products";
import { PCP_PRICE, PCP_SLUG, PCP_CALENDLY_URL } from "../data/positiveCyclePlan";

describe("Positive Cycle Plan price", () => {
  it("charges ₹2,499 (249900 paise) on the server", () => {
    expect(PAID_PRODUCTS["positive-cycle-plan"].amount).toBe(249900);
    expect(PAID_PRODUCTS["positive-cycle-plan"].isCall).toBe(true);
  });

  it("shows the same price on the page as the server charges", () => {
    expect(PAID_PRODUCTS[PCP_SLUG].amount).toBe(PCP_PRICE.saleInr * 100);
    expect(PCP_PRICE.mrpInr).toBe(PCP_PRICE.saleInr); // no early-bird / strike-through price
  });

  it("emails a link to choose a slot after payment", () => {
    expect(PAID_PRODUCTS["positive-cycle-plan"].bookingUrl).toBe(POSITIVE_CYCLE_PLAN_CALENDLY_URL);
  });

  it("uses the same 45-minute Calendly link on the page and in the email", () => {
    expect(PCP_CALENDLY_URL).toBe(POSITIVE_CYCLE_PLAN_CALENDLY_URL);
    expect(PCP_CALENDLY_URL).toContain("45min");
  });
});
