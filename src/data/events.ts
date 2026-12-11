// Upcoming events shown on /events and in the home-page strip.
//
// To add an event: copy one entry, give it a new unique `slug`, and fill in the details.
// Events disappear from the site on their own once `endsAt` has passed, so old ones can stay here.
// Times are written with the India offset (+05:30) so they are correct for every visitor.

import manifest2027Poster from "@/assets/events/manifest-your-2027-poster.jpg";

export const WHATSAPP_NUMBER = "919967436694"; // +91 99674 36694, country code, no spaces or plus
export const WHATSAPP_DISPLAY = "+91 99674 36694";

export type SiteEvent = {
  slug: string;
  /** Series or host line shown above the title, e.g. "The Waiting Room presents". */
  series?: string;
  title: string;
  tagline: string;
  audience: string;
  hook?: string;
  intro: string;
  benefits: string[];
  note?: string;
  invite?: string;
  startsAt: string; // ISO date-time with offset
  endsAt: string; // ISO date-time with offset
  venue: { area: string; city: string; addressNote?: string };
  priceInr: number;
  seatsNote?: string;
  poster?: string;
  posterAlt?: string;
};

export const EVENTS: SiteEvent[] = [
  {
    slug: "manifest-your-2027",
    series: "The Waiting Room presents",
    title: "Manifest Your 2027",
    tagline: "Your life doesn't have to wait.",
    audience: "For working women on the fertility journey",
    hook: "A scan at 9. A meeting at 10. Same calm face.",
    intro: 'If every plan starts with "let\'s see what happens next month", this gentle afternoon is for you.',
    benefits: [
      "Manifest a 2027 that's about you, not a test result",
      "Let go of what's not in your hands, and stop carrying both",
      "A 2-minute calm reset for scans, meetings and hard days",
      "A private room of women who understand without explanation",
    ],
    note: "The Waiting Room is a safe space for women on the fertility journey. No medical advice. No promises about outcomes. Just you, your calm, and a 2027 that keeps moving.",
    invite: "Come spend one afternoon with women who truly understand, and leave feeling lighter and clearer about 2027.",
    startsAt: "2026-12-19T16:00:00+05:30",
    endsAt: "2026-12-19T18:00:00+05:30",
    venue: { area: "Bandra West", city: "Mumbai", addressNote: "Exact address shared after you book." },
    priceInr: 899,
    seatsNote: "Limited seats",
    poster: manifest2027Poster,
    posterAlt: "Manifest Your 2027 event poster: Saturday 19 December 2026, 4 to 6 pm, Bandra West, Mumbai, Rs 899",
  },
];

/** Events that have not ended yet, soonest first. */
export const getUpcomingEvents = (now: Date = new Date(), events: SiteEvent[] = EVENTS): SiteEvent[] =>
  events
    .filter((e) => new Date(e.endsAt).getTime() > now.getTime())
    .sort((a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime());

const IST = "Asia/Kolkata";

/** "Saturday, 19 December 2026" */
export const formatEventDate = (e: SiteEvent) =>
  new Date(e.startsAt).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: IST,
  });

/** "Sat 19 Dec" */
export const formatEventShortDate = (e: SiteEvent) =>
  new Date(e.startsAt)
    .toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: IST })
    .replace(",", "");

const formatClock = (iso: string) =>
  new Date(iso)
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: IST })
    .replace(":00", "")
    .replace(/\s?(am|pm)/i, (_, p: string) => ` ${p.toLowerCase()}`);

/** "4 pm to 6 pm" */
export const formatEventTime = (e: SiteEvent) => `${formatClock(e.startsAt)} to ${formatClock(e.endsAt)}`;

export const formatPrice = (inr: number) => `₹${inr.toLocaleString("en-IN")}`;

/** WhatsApp link with the booking message already typed in. */
export const whatsappBookingLink = (e: SiteEvent) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Archana, I'd like to book a seat for ${e.title} on ${formatEventShortDate(e)}.`,
  )}`;
