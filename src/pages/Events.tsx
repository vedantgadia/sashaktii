import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, IndianRupee, Check, MessageCircle, Share2, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LotusWatermark from "@/components/LotusWatermark";
import { fadeInUp, stagger } from "@/lib/animations";
import archanaPhoto from "@/assets/archana-professional.jpg";
import {
  getUpcomingEvents,
  formatEventDate,
  formatEventTime,
  formatPrice,
  whatsappBookingLink,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  type SiteEvent,
} from "@/data/events";

const SITE = "https://sashaktii.com";

// Google reads this to understand the event (it may or may not show it in results).
const eventJsonLd = (e: SiteEvent) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: e.title,
  description: `${e.tagline} ${e.intro}`,
  startDate: e.startsAt,
  endDate: e.endsAt,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: `${e.venue.area}, ${e.venue.city}`,
    address: { "@type": "PostalAddress", addressLocality: e.venue.city, addressRegion: "Maharashtra", addressCountry: "IN" },
  },
  image: e.poster ? [new URL(e.poster, SITE).toString()] : undefined,
  organizer: { "@type": "Organization", name: "SaShaktii", url: SITE },
  performer: { "@type": "Person", name: "Archana Khemka" },
  offers: {
    "@type": "Offer",
    price: e.priceInr,
    priceCurrency: "INR",
    availability: "https://schema.org/LimitedAvailability",
    url: `${SITE}/events#${e.slug}`,
  },
});

const shareEvent = async (e: SiteEvent) => {
  const url = `${SITE}/events#${e.slug}`;
  const text = `${e.title}: ${e.tagline}`;
  try {
    if (navigator.share) {
      await navigator.share({ title: e.title, text, url });
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast.success("Link copied. Paste it anywhere to share.");
  } catch {
    // Share sheet closed or clipboard blocked: fall back to WhatsApp share.
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
  }
};

const Fact = ({ icon: Icon, label, value, sub }: { icon: typeof Calendar; label: string; value: string; sub?: string }) => (
  <div className="rounded-2xl border border-accent/50 bg-card p-5">
    <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-primary/80 mb-2">
      <Icon className="h-4 w-4" />
      {label}
    </div>
    <p className="text-lg font-semibold text-foreground leading-snug">{value}</p>
    {sub && <p className="text-sm text-muted-foreground mt-1">{sub}</p>}
  </div>
);

const BookButton = ({ e, size = "lg" }: { e: SiteEvent; size?: "lg" | "default" }) => (
  <Button asChild size={size} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl px-8">
    <a href={whatsappBookingLink(e)} target="_blank" rel="noopener noreferrer">
      <MessageCircle className="mr-2 h-4 w-4" />
      Book on WhatsApp
    </a>
  </Button>
);

const FeaturedEvent = ({ e }: { e: SiteEvent }) => (
  <article id={e.slug} className="scroll-mt-28">
    {/* Hero */}
    <section className="pt-28 md:pt-36 pb-12 md:pb-16 px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 opacity-[0.05] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
        <LotusWatermark className="w-[450px] h-[450px]" />
      </div>
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
            Upcoming Event
          </motion.p>
          {e.series && (
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl font-heading italic text-primary mb-2">
              {e.series}
            </motion.p>
          )}
          <motion.p variants={fadeInUp} className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-foreground/70 mb-4">
            {e.audience}
          </motion.p>
          <motion.h1
            variants={fadeInUp}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary leading-tight mb-4"
          >
            {e.title}
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-2xl md:text-3xl font-heading italic text-foreground mb-8">
            {e.tagline}
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
            <BookButton e={e} />
            <p className="text-sm text-muted-foreground">
              {e.seatsNote ? `${e.seatsNote}. ` : ""}Register privately on WhatsApp: {WHATSAPP_DISPLAY}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Key facts */}
    <section className="px-4 pb-12 md:pb-16">
      <div className="container mx-auto max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Fact icon={Calendar} label="Date" value={formatEventDate(e)} />
        <Fact icon={Clock} label="Time" value={formatEventTime(e)} />
        <Fact icon={MapPin} label="Venue" value={`${e.venue.area}, ${e.venue.city}`} sub={e.venue.addressNote} />
        <Fact icon={IndianRupee} label="Investment" value={formatPrice(e.priceInr)} sub={e.seatsNote} />
      </div>
    </section>

    {/* What happens */}
    <section className="py-16 md:py-20 px-4 bg-card">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          {e.hook && (
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-4xl font-heading font-bold text-foreground text-center mb-4">
              {e.hook}
            </motion.h2>
          )}
          <motion.p variants={fadeInUp} className="text-lg text-muted-foreground text-center leading-relaxed mb-10">
            {e.intro}
          </motion.p>
          <motion.ul variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {e.benefits.map((b) => (
              <li key={b} className="flex gap-3 rounded-2xl bg-background p-5 shadow-sm">
                <Check className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                <span className="text-foreground/90 leading-relaxed">{b}</span>
              </li>
            ))}
          </motion.ul>
          {e.note && (
            <motion.p variants={fadeInUp} className="text-base italic text-foreground/70 text-center leading-relaxed">
              {e.note}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>

    {/* Host */}
    <section className="py-16 md:py-20 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left"
        >
          <motion.img
            variants={fadeInUp}
            src={archanaPhoto}
            alt="Archana Khemka"
            loading="lazy"
            className="w-40 h-40 rounded-full object-cover border-4 border-secondary shrink-0"
          />
          <motion.div variants={fadeInUp}>
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-2">Your host</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-1">Archana Khemka</h2>
            <p className="text-secondary font-semibold mb-3">Founder, SaShaktii</p>
            <p className="text-muted-foreground leading-relaxed">
              ICF MCC Trained Coach · NLP Master Practitioner · EFT · Heal Your Life
            </p>
            <Link to="/about" className="inline-block mt-3 text-primary font-medium hover:underline">
              Read Archana's story
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>

    {/* Invite + poster */}
    <section className="py-16 md:py-20 px-4 bg-muted">
      <div className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          {e.invite && (
            <p className="text-2xl md:text-3xl font-heading text-foreground leading-snug mb-6">{e.invite}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start mb-4">
            <BookButton e={e} />
            <Button variant="outline" size="lg" className="rounded-xl" onClick={() => shareEvent(e)}>
              <Share2 className="mr-2 h-4 w-4" />
              Share this event
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">Please share this with anyone you feel could use it. 🤍</p>
        </div>
        {e.poster && (
          <figure className="mx-auto max-w-sm w-full">
            <img src={e.poster} alt={e.posterAlt ?? e.title} loading="lazy" className="w-full rounded-2xl shadow-xl" />
            <figcaption className="mt-3 text-center">
              <a
                href={e.poster}
                download={`${e.slug}-poster.jpg`}
                className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline"
              >
                <Download className="h-4 w-4" />
                Save the poster
              </a>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  </article>
);

const EventCard = ({ e }: { e: SiteEvent }) => (
  <article id={e.slug} className="scroll-mt-28 rounded-2xl bg-card p-6 shadow-sm flex flex-col">
    {e.series && <p className="text-sm italic text-primary mb-1">{e.series}</p>}
    <h3 className="text-2xl font-heading font-bold text-foreground mb-1">{e.title}</h3>
    <p className="text-muted-foreground mb-4">{e.tagline}</p>
    <ul className="space-y-1.5 text-sm text-foreground/80 mb-6">
      <li className="flex gap-2"><Calendar className="h-4 w-4 text-primary mt-0.5" />{formatEventDate(e)}</li>
      <li className="flex gap-2"><Clock className="h-4 w-4 text-primary mt-0.5" />{formatEventTime(e)}</li>
      <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary mt-0.5" />{e.venue.area}, {e.venue.city}</li>
      <li className="flex gap-2"><IndianRupee className="h-4 w-4 text-primary mt-0.5" />{formatPrice(e.priceInr)}</li>
    </ul>
    <div className="mt-auto">
      <BookButton e={e} size="default" />
    </div>
  </article>
);

const NoEvents = () => (
  <section className="pt-28 md:pt-36 pb-24 px-4">
    <div className="container mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Events</p>
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">No events coming up right now</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Message me on WhatsApp and I'll let you know when the next gathering is planned.
      </p>
      <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl px-8">
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Archana, please let me know about your next event.")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          Tell me about the next event
        </a>
      </Button>
    </div>
  </section>
);

export default function Events() {
  const upcoming = getUpcomingEvents();
  const [featured, ...more] = upcoming;

  useEffect(() => {
    const prevTitle = document.title;
    document.title = featured ? `${featured.title} | Events | SaShaktii` : "Events | SaShaktii";

    if (!upcoming.length) return () => { document.title = prevTitle; };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.events = "true";
    script.text = JSON.stringify(upcoming.map(eventJsonLd));
    document.head.appendChild(script);

    // Arriving from a shared link like /events#slug: scroll to that event once it is on the page.
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
    return () => {
      document.title = prevTitle;
      script.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {featured ? <FeaturedEvent e={featured} /> : <NoEvents />}
      {more.length > 0 && (
        <section className="py-16 md:py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-10">More upcoming events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {more.map((e) => (
                <EventCard key={e.slug} e={e} />
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
}
