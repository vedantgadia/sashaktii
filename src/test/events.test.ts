import { describe, it, expect } from "vitest";
import {
  EVENTS,
  getUpcomingEvents,
  formatEventDate,
  formatEventTime,
  formatPrice,
  whatsappBookingLink,
  type SiteEvent,
} from "../data/events";

const manifest = EVENTS.find((e) => e.slug === "manifest-your-2027") as SiteEvent;

describe("events", () => {
  it("has unique slugs", () => {
    const slugs = EVENTS.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("every event ends after it starts", () => {
    for (const e of EVENTS) expect(new Date(e.endsAt).getTime()).toBeGreaterThan(new Date(e.startsAt).getTime());
  });

  it("shows Manifest Your 2027 in India time", () => {
    expect(formatEventDate(manifest)).toBe("Saturday, 19 December 2026");
    expect(formatEventTime(manifest)).toBe("4 pm to 6 pm");
    expect(formatPrice(manifest.priceInr)).toBe("₹899");
  });

  it("lists the event before it ends and hides it after", () => {
    expect(getUpcomingEvents(new Date("2026-12-19T17:59:00+05:30")).map((e) => e.slug)).toContain(manifest.slug);
    expect(getUpcomingEvents(new Date("2026-12-19T18:01:00+05:30")).map((e) => e.slug)).not.toContain(manifest.slug);
  });

  it("sorts several upcoming events soonest first", () => {
    const later = { ...manifest, slug: "later", startsAt: "2027-02-01T16:00:00+05:30", endsAt: "2027-02-01T18:00:00+05:30" };
    const sooner = { ...manifest, slug: "sooner", startsAt: "2027-01-10T16:00:00+05:30", endsAt: "2027-01-10T18:00:00+05:30" };
    const list = getUpcomingEvents(new Date("2027-01-01T00:00:00+05:30"), [later, sooner, manifest]);
    expect(list.map((e) => e.slug)).toEqual(["sooner", "later"]);
  });

  it("opens WhatsApp to Archana's number with the booking message typed in", () => {
    const url = new URL(whatsappBookingLink(manifest));
    expect(url.origin + url.pathname).toBe("https://wa.me/919967436694");
    expect(url.searchParams.get("text")).toBe("Hi Archana, I'd like to book a seat for Manifest Your 2027 on Sat 19 Dec.");
  });
});
