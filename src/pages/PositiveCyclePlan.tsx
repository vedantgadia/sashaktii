import { motion } from "framer-motion";
import {
  Heart, Calendar, ShieldCheck, CheckCircle2, ArrowRight, Clock, Video, Languages, Eye, PenLine,
  CalendarCheck, Footprints, Headphones, Quote, Moon, Users, ClipboardList, CreditCard,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import LotusWatermark from "@/components/LotusWatermark";
import { CycleRing, Lotus, Blob } from "@/components/pcp/Illustrations";
import archanaPhoto from "@/assets/archana-professional.jpg";
import meditationImg from "@/assets/community-meditation.jpg";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import CompatibilityForm from "@/components/CompatibilityForm";
import PaymentGateDialog from "@/components/PaymentGateDialog";
import { fadeInUp, stagger } from "@/lib/animations";
import { PCP_SLUG, PCP_PRICE, PCP_CALENDLY_URL as CALENDLY_URL } from "@/data/positiveCyclePlan";

const PRICE_LABEL = `₹${PCP_PRICE.saleInr.toLocaleString("en-IN")}`;
const TERMS_NOTE = "The session fee is non-refundable.";

// Testimonials stay hidden until each woman has given her written okay and
// [Initials] are replaced with real initials. Turn this on only then.
const SHOW_TESTIMONIALS = false;

const CONTACT_KEY = "sashaktii_call_contact";
const PAID_KEY = "sashaktii_pcp_paid";

type Phase = "intro" | "compatibility" | "pay" | "schedule" | "confirmed";
type Contact = { name?: string; email?: string; phone?: string; countryCode?: string };

const readSavedContact = (): Contact | null => {
  try {
    const raw = localStorage.getItem(CONTACT_KEY);
    return raw ? (JSON.parse(raw) as Contact) : null;
  } catch {
    return null;
  }
};

const takeaways = [
  {
    icon: Eye,
    title: "Clarity on what's really holding you back.",
    body: "The thoughts and beliefs that have been weighing on you, finally seen for what they are.",
  },
  {
    icon: PenLine,
    title: "Your own personal affirmations.",
    body: "You create them during the session, so they truly belong to you, and you get them in writing to carry with you.",
  },
  {
    icon: CalendarCheck,
    title: "A plan for this month.",
    body: "What to change, what to let go of, and what to start, so this month feels different from the last one.",
  },
  {
    icon: Footprints,
    title: "The things you've been putting off, finally feeling doable.",
    body: "Often the answers are right in front of us. We just need someone to help us see them.",
  },
];

const forYouIf = [
  "Trying to conceive naturally",
  "Going through IUI or IVF",
  "Freezing your eggs",
  "Trying again after a miscarriage or loss",
  "Living with PMOS (previously PCOS) or PCOD",
  "Waiting to start treatment",
  "Trying for your second child",
  "Considering a donor or adoption",
  "Still unsure whether you want a child, and want clarity",
];

const feelingIf = [
  "Tired of being strong all the time",
  "Alone, even when people are around you",
  "Scared to hope, but scared not to",
  "Like you don't recognize yourself anymore",
];

const testimonials = [
  "I felt like someone wrapped a warm blanket around me. I haven't felt that cared for in a long time.",
  "For the first time, I felt someone truly understood what I'm going through. I didn't have to explain myself.",
  "The things I'd been postponing suddenly felt so doable. They were right under my nose and I just wasn't seeing them.",
];

const faqs = [
  {
    q: "Is this a medical consultation?",
    a: "No. I'm not a doctor and I don't give medical advice. This session is about your mind, your emotions and how you go through this journey. Please keep following your doctor's guidance.",
  },
  {
    q: "Will this help me get pregnant?",
    a: "I can't promise a result on any report, and I'd be wary of anyone who does. What I can promise is that you'll leave clearer, lighter, and with a plan for this month.",
  },
  {
    q: "I'm not on any treatment right now. Is this still for me?",
    a: "Yes. Whether you're trying naturally, taking a break, or still deciding, this session meets you where you are.",
  },
  {
    q: "What if I get emotional on the call?",
    a: "That's completely okay. This is a safe space. Nothing you feel is too much.",
  },
  {
    q: "Is it confidential?",
    a: "Yes. What you share stays between us.",
  },
];

const Section = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <section className={`py-16 md:py-24 px-4 ${className}`}>
    <div className="container mx-auto max-w-3xl">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        {children}
      </motion.div>
    </div>
  </section>
);

const H2 = ({ children }: { children: React.ReactNode }) => (
  <motion.h2
    variants={fadeInUp}
    className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-8"
  >
    {children}
  </motion.h2>
);

const PositiveCyclePlan = () => {
  const [phase, setPhase] = useState<Phase>("intro");
  const [gateOpen, setGateOpen] = useState(false);
  const [contact, setContact] = useState<Contact>({});
  const [compatDone, setCompatDone] = useState(false);

  // Mobile: show a booking bar at the bottom once the hero button has scrolled out of view.
  const heroCtaRef = useRef<HTMLDivElement>(null);
  const [showStickyCta, setShowStickyCta] = useState(false);
  useEffect(() => {
    if (phase !== "intro") {
      setShowStickyCta(false);
      return;
    }
    const el = heroCtaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      setShowStickyCta(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [phase]);

  // Returning visitors: skip steps they have already done on this device.
  useEffect(() => {
    const saved = readSavedContact();
    if (saved) setContact(saved);
    if (sessionStorage.getItem("compatibility_submitted") === "true") setCompatDone(true);
    if (localStorage.getItem(PAID_KEY) === "true") setPhase("schedule");
  }, []);

  // Once she has paid and is choosing a slot, Calendly tells us when she books.
  useEffect(() => {
    if (phase !== "schedule") return;
    const handler = (e: MessageEvent) => {
      if (typeof e.origin === "string" && e.origin.includes("calendly.com")) {
        const data = e.data as { event?: string };
        if (data?.event === "calendly.event_scheduled") {
          localStorage.removeItem(PAID_KEY);
          setPhase("confirmed");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [phase]);

  const goToPayment = () => {
    setPhase("pay");
    setGateOpen(true);
  };

  const begin = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (compatDone) goToPayment();
    else setPhase("compatibility");
  };

  const calendlyUrl =
    contact.name || contact.email
      ? `${CALENDLY_URL}?name=${encodeURIComponent(contact.name ?? "")}&email=${encodeURIComponent(contact.email ?? "")}`
      : CALENDLY_URL;

  const BookButton = ({ variant = "default" }: { variant?: "default" | "light" }) => (
    <Button
      onClick={begin}
      size="lg"
      className={`px-10 py-6 rounded-xl text-base shadow-lg ${
        variant === "light"
          ? "bg-background text-primary hover:bg-background/90"
          : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
      }`}
    >
      <Calendar className="mr-2 h-4 w-4" />
      Book My Session · {PRICE_LABEL}
    </Button>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PaymentGateDialog
        open={gateOpen}
        onOpenChange={(o) => {
          setGateOpen(o);
          // Closed without paying: go back to the page instead of a blank step.
          if (!o && phase === "pay") setPhase("intro");
        }}
        productSlug={PCP_SLUG}
        productTitle="The Positive Cycle Plan"
        price={PCP_PRICE}
        mode="call"
        callTermsNote={TERMS_NOTE}
        initialValues={contact}
        onUnlock={() => {
          localStorage.setItem(PAID_KEY, "true");
          setGateOpen(false);
          setPhase("schedule");
          setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
        }}
      />

      {/* ===== STEP 1: COMPATIBILITY FORM ===== */}
      {phase === "compatibility" && (
        <section className="pt-28 pb-16 md:pb-24 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <LotusWatermark className="w-[400px] h-[400px]" />
          </div>
          <CompatibilityForm
            submitLabel={`Continue to Payment · ${PRICE_LABEL}`}
            initialContact={contact}
            onComplete={(c) => {
              const saved = readSavedContact();
              setContact(saved ?? { name: c.name, email: c.email });
              setCompatDone(true);
              goToPayment();
            }}
          />
        </section>
      )}

      {/* ===== STEP 2: PAYMENT (dialog open over this holding screen) ===== */}
      {phase === "pay" && (
        <section className="pt-28 pb-16 px-4 min-h-[60vh] flex items-center justify-center">
          <div className="max-w-lg text-center">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Step 2 of 3</p>
            <h1 className="text-3xl font-heading font-bold text-foreground mb-4">Confirm your session</h1>
            <p className="text-muted-foreground mb-6">
              Pay {PRICE_LABEL}, then choose your slot. {TERMS_NOTE}
            </p>
            <Button onClick={() => setGateOpen(true)} size="lg" className="rounded-xl">
              Pay {PRICE_LABEL}
            </Button>
          </div>
        </section>
      )}

      {/* ===== STEP 3: CHOOSE A SLOT ===== */}
      {phase === "schedule" && (
        <section className="pt-28 pb-16 md:pb-24 px-4">
          <div className="container mx-auto max-w-3xl">
            <div className="text-center mb-8">
              <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Step 3 of 3</p>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">Choose your slot</h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Your payment is received. Pick a time below. Your Google Meet link arrives as soon as you book.
              </p>
            </div>
            <CalendlyEmbed url={calendlyUrl} title="" subtitle="" />
            <p className="text-center text-sm text-muted-foreground mt-6 max-w-xl mx-auto">
              Can't find a time that works for you? Email{" "}
              <a href="mailto:hello@sashaktii.com" className="text-primary font-medium hover:underline">
                hello@sashaktii.com
              </a>{" "}
              with the times that suit you, and I'll find one for us.
            </p>
          </div>
        </section>
      )}

      {/* ===== DONE ===== */}
      {phase === "confirmed" && (
        <section className="pt-28 pb-16 px-4 min-h-[70vh] flex items-center justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg w-full text-center">
            <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">You're all set. 💛</h2>
            <p className="text-muted-foreground text-base mb-4">
              Your session is booked. Your Google Meet link is on its way to your inbox.
            </p>
            <p className="text-foreground/80 italic">
              Please join from a quiet place where you can be alone and speak freely.
            </p>
          </motion.div>
        </section>
      )}

      {/* ===== THE PAGE ===== */}
      {phase === "intro" && (
        <>
          {/* Hero */}
          <section className="pt-24 md:pt-32 pb-10 md:pb-20 px-4 relative overflow-clip bg-gradient-to-b from-[#F5EDE4]/70 to-background">
            <Blob className="absolute -top-24 -right-24 w-72 md:w-[28rem] opacity-[0.12] pointer-events-none" color="#C44779" />
            <Blob className="absolute top-1/2 -left-32 w-72 md:w-96 opacity-[0.12] pointer-events-none" color="#9CAF88" />
            <div className="container mx-auto max-w-6xl relative">
              <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center md:text-left order-2 md:order-1">
                  <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-3">
                    Your First Step
                  </motion.p>
                  <motion.h1
                    variants={fadeInUp}
                    className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-5"
                  >
                    The <span className="text-secondary italic">Positive Cycle</span> Plan
                  </motion.h1>
                  <motion.p variants={fadeInUp} className="text-xl md:text-2xl font-heading text-foreground mb-3">
                    You can't control the result. You can control how you go into it.
                  </motion.p>
                  <motion.p variants={fadeInUp} className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                    In 60 minutes, we find what to change this month so your next cycle feels different.
                  </motion.p>
                  <motion.p variants={fadeInUp} className="text-base italic text-primary/80 mb-6">
                    Imagine starting this month with a clear plan instead of another anxious wait.
                  </motion.p>
                  <motion.div variants={fadeInUp} ref={heroCtaRef} className="flex flex-col items-center md:items-start gap-3">
                    <BookButton />
                    <p className="text-sm text-muted-foreground">A private 60-minute online session with Archana</p>
                  </motion.div>
                  <motion.ul variants={fadeInUp} className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
                    {[
                      { icon: Clock, label: "60 minutes" },
                      { icon: Video, label: "Online, on Google Meet" },
                      { icon: Languages, label: "English or Hindi" },
                    ].map(({ icon: Icon, label }) => (
                      <li key={label} className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border/60 px-3 py-1.5 text-xs md:text-sm text-foreground/80 shadow-sm">
                        <Icon className="h-3.5 w-3.5 text-primary" /> {label}
                      </li>
                    ))}
                  </motion.ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  className="order-1 md:order-2 flex justify-center"
                >
                  <CycleRing className="w-56 h-56 sm:w-72 sm:h-72 md:w-[26rem] md:h-[26rem]" />
                </motion.div>
              </div>
            </div>
          </section>

          {/* What is a positive cycle? */}
          <section className="py-14 md:py-24 px-4 bg-card">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl">
              <H2>What is a positive cycle?</H2>
              <motion.p variants={fadeInUp} className="text-center text-lg font-medium text-foreground mb-8">
                A positive cycle isn't only about a test result.
              </motion.p>
              <motion.div variants={fadeInUp} className="grid gap-3 md:grid-cols-3 md:gap-5 mb-8">
                {[
                  { from: "scared", to: "strong" },
                  { from: "confused", to: "clear" },
                  { from: "waiting for the next report", to: "like yourself again" },
                ].map(({ from, to }) => (
                  <div key={to} className="flex items-center justify-center gap-3 rounded-2xl bg-background border border-border/50 px-4 py-4 md:flex-col md:py-6">
                    <span className="text-sm md:text-base text-muted-foreground line-through decoration-secondary/40">{from}</span>
                    <ArrowRight className="h-4 w-4 text-secondary shrink-0 md:rotate-90" />
                    <span className="font-heading text-lg md:text-2xl font-semibold text-primary text-center">{to}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeInUp} className="max-w-3xl mx-auto space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed text-center">
                <p>
                  It's a month where you feel strong instead of scared. Clear instead of confused. Like yourself again,
                  instead of someone just waiting for the next report.
                </p>
                <p>
                  Whether you're trying for a baby, starting treatment, healing after a loss, or still deciding what's
                  right for you, a positive cycle is one where you move forward feeling sure of yourself.
                </p>
              </motion.div>
            </motion.div>
          </section>

          {/* What you'll walk away with */}
          <section className="py-14 md:py-24 px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl">
              <H2>What you'll walk away with</H2>
              <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                {takeaways.map((t, i) => {
                  const Icon = t.icon;
                  return (
                    <motion.div
                      key={t.title}
                      variants={fadeInUp}
                      className="relative rounded-3xl bg-card border border-border/50 p-5 md:p-7 shadow-sm overflow-hidden"
                    >
                      <span className="absolute top-2 right-5 font-heading text-6xl md:text-7xl font-bold leading-none text-secondary/15 select-none" aria-hidden="true">
                        {i + 1}
                      </span>
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${i % 2 ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-heading text-xl md:text-2xl font-semibold text-foreground mb-2 leading-snug relative">{t.title}</h3>
                      <p className="text-foreground/75 leading-relaxed relative">{t.body}</p>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                variants={fadeInUp}
                className="mt-6 md:mt-8 rounded-3xl overflow-hidden grid md:grid-cols-5 bg-primary text-primary-foreground shadow-md"
              >
                <img
                  src={meditationImg}
                  alt="A woman meditating in warm morning light"
                  loading="lazy"
                  className="w-full h-44 md:h-full object-cover md:col-span-2"
                />
                <div className="p-6 md:p-8 md:col-span-3 flex flex-col justify-center">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground/70 mb-2">
                    <Headphones className="h-4 w-4" /> Bonus
                  </p>
                  <h3 className="font-heading text-2xl md:text-3xl font-semibold mb-3">A live guided meditation, just for you</h3>
                  <p className="text-primary-foreground/85 leading-relaxed">
                    We do it together during the session, and you get the recording to keep. It's something your heart will
                    remember long after the call ends.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </section>

          {/* For you if */}
          <section className="py-14 md:py-24 px-4 bg-[#F5EDE4]/60 relative overflow-clip">
            <Lotus className="absolute -bottom-6 -right-10 w-56 md:w-80 opacity-[0.08] pointer-events-none" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl relative">
              <H2>This session is for you if you are…</H2>
              <motion.ul variants={fadeInUp} className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10 md:mb-14">
                {forYouIf.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-background border border-primary/15 px-4 py-2 text-sm md:text-base text-foreground/85 shadow-sm"
                  >
                    <Heart className="h-3.5 w-3.5 text-secondary shrink-0" fill="currentColor" /> {item}
                  </li>
                ))}
              </motion.ul>
              <motion.h3 variants={fadeInUp} className="font-heading text-2xl md:text-3xl font-semibold text-foreground text-center mb-6">
                And if you're feeling…
              </motion.h3>
              <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 max-w-3xl mx-auto">
                {feelingIf.map((item, i) => (
                  <div
                    key={item}
                    className={`relative rounded-2xl px-5 py-4 font-heading text-lg md:text-xl italic text-foreground shadow-sm ${
                      i % 2 ? "bg-primary/10 sm:mt-6" : "bg-secondary/10"
                    }`}
                  >
                    <Quote className="h-4 w-4 text-secondary/60 mb-1" />
                    {item}
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </section>

          {/* Not for you if */}
          <section className="py-12 md:py-20 px-4">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="container mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-secondary/30 px-5 py-8 md:px-12 md:py-12 text-center"
            >
              <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                This session is not for you if…
              </motion.h2>
              <motion.p variants={fadeInUp} className="font-heading text-xl md:text-2xl text-secondary mb-4">
                You want things to change, but you're not ready to change anything yourself.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-base md:text-lg text-foreground/75 leading-relaxed">
                If you'd rather stay where you are because it feels familiar, even when it hurts, this session will feel
                uncomfortable. It's made for women who are ready to try something different this month.
              </motion.p>
            </motion.div>
          </section>

          {/* Why Archana */}
          <section className="py-14 md:py-24 px-4 bg-card relative overflow-clip">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl">
              <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
                <motion.div variants={fadeInUp} className="md:col-span-2 relative mx-auto w-56 sm:w-64 md:w-full max-w-sm">
                  <Blob className="absolute -inset-6 w-[calc(100%+3rem)] opacity-25" color="#9CAF88" />
                  <img
                    src={archanaPhoto}
                    alt="Archana Khemka"
                    loading="lazy"
                    className="relative rounded-t-full rounded-b-[2.5rem] aspect-[4/5] w-full object-cover object-top shadow-xl border-8 border-background"
                  />
                </motion.div>
                <div className="md:col-span-3">
                  <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-5 text-center md:text-left">
                    Why Archana?
                  </motion.h2>
                  <motion.div variants={fadeInUp} className="space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed">
                    <p>
                      I spent four years trying to conceive, including going through IVF. I know the hoping, the waiting,
                      the crash, and the starting over. I know what it feels like when everyone around you loves you, but
                      nobody really understands.
                    </p>
                    <p>Today I'm a mother of twins, and I've spoken with 100+ women on this journey.</p>
                  </motion.div>
                  <motion.ul variants={fadeInUp} className="mt-5 flex flex-wrap gap-2 justify-center md:justify-start">
                    {["ICF MCC Trained Coach", "NLP Master Practitioner", "EFT", "Ho'oponopono", "Heal Your Life"].map((c) => (
                      <li key={c} className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs md:text-sm font-medium">
                        {c}
                      </li>
                    ))}
                  </motion.ul>
                  <motion.p variants={fadeInUp} className="mt-4 italic text-foreground/70 text-center md:text-left">
                    And most of all, lived experience.
                  </motion.p>
                  <motion.div variants={fadeInUp} className="mt-5 text-center md:text-left">
                    <Link to="/about" className="inline-flex items-center gap-1.5 text-secondary font-semibold hover:gap-2 transition-all">
                      Read my full story <ArrowRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Safe space */}
          <section className="py-14 md:py-24 px-4">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl">
              <H2>Your safe space</H2>
              <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                {[
                  {
                    icon: Moon,
                    text: "This 60 minutes is only for you. Please join from a quiet place where you can be alone and speak freely, with no interruptions and no holding back.",
                  },
                  {
                    icon: Users,
                    text: "Many women find this so helpful that they want their partner to experience it too. They're welcome to book a session of their own.",
                  },
                  { icon: Languages, text: "Feel more at home in Hindi? We can have our whole conversation in Hindi." },
                ].map(({ icon: Icon, text }, i) => (
                  <motion.div key={i} variants={fadeInUp} className="rounded-3xl bg-card border border-border/50 p-6 text-center shadow-sm">
                    <div className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4 ${i === 1 ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className={`text-foreground/80 leading-relaxed ${i === 2 ? "italic" : ""}`}>{text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Testimonials (hidden until consent is in) */}
          {SHOW_TESTIMONIALS && (
            <Section className="bg-primary/5">
              <H2>What women say</H2>
              <motion.div variants={fadeInUp} className="space-y-5">
                {testimonials.map((q) => (
                  <blockquote key={q} className="p-6 rounded-2xl bg-background border border-border/50">
                    <p className="text-foreground/80 italic text-lg">"{q}"</p>
                    <footer className="mt-3 text-sm font-semibold text-foreground">[Initials]</footer>
                  </blockquote>
                ))}
              </motion.div>
            </Section>
          )}

          {/* How to book */}
          <section className="pt-14 md:pt-24 pb-16 md:pb-24 px-4 bg-primary text-primary-foreground relative overflow-clip">
            <Lotus className="absolute -top-4 -left-10 w-56 md:w-80 opacity-[0.07] pointer-events-none" petal="#ffffff" leaf="#ffffff" />
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="container mx-auto max-w-5xl relative">
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-center mb-10">
                How to book
              </motion.h2>
              <motion.ol variants={fadeInUp} className="relative grid md:grid-cols-3 gap-6 md:gap-8">
                <div className="hidden md:block absolute top-7 left-[16%] right-[16%] border-t-2 border-dashed border-primary-foreground/30" aria-hidden="true" />
                <div className="md:hidden absolute top-2 bottom-2 left-7 border-l-2 border-dashed border-primary-foreground/30" aria-hidden="true" />
                {[
                  {
                    icon: ClipboardList,
                    t: "Fill in the short compatibility form.",
                    b: "It helps me understand you before we meet, so we can make the most of your 60 minutes.",
                  },
                  { icon: CreditCard, t: `Pay ${PRICE_LABEL}`, b: "" },
                  { icon: CalendarCheck, t: "Choose your slot.", b: "Your Google Meet link arrives as soon as you book." },
                ].map((step, i) => (
                  <li key={step.t} className="relative flex md:flex-col md:items-center md:text-center gap-4">
                    <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-lg">
                      <step.icon className="h-6 w-6" />
                      <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-background text-primary text-xs font-bold flex items-center justify-center">
                        {i + 1}
                      </span>
                    </span>
                    <p className="text-primary-foreground/85 text-base pt-2 md:pt-0">
                      <strong className="block text-primary-foreground font-heading text-xl mb-1">{step.t}</strong>
                      {step.b}
                    </p>
                  </li>
                ))}
              </motion.ol>
              <motion.div variants={fadeInUp} className="mt-10 space-y-2 text-center text-sm text-primary-foreground/80 italic">
                <p>
                  Already paid but haven't filled the form?{" "}
                  <Link to="/compatibility-check" className="text-primary-foreground not-italic font-semibold underline underline-offset-4">
                    Please fill it before your session.
                  </Link>
                </p>
                <p>
                  Can't find a time that works for you? Email{" "}
                  <a href="mailto:hello@sashaktii.com" className="text-primary-foreground not-italic font-semibold underline underline-offset-4">
                    hello@sashaktii.com
                  </a>{" "}
                  with the times that suit you, and I'll find one for us.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="mt-8 flex flex-col items-center gap-3">
                <BookButton variant="light" />
                <p className="text-sm text-primary-foreground/75 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {TERMS_NOTE}
                </p>
              </motion.div>
            </motion.div>
          </section>

          {/* FAQ */}
          <Section>
            <H2>Questions women ask</H2>
            <motion.div variants={fadeInUp}>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left text-base md:text-lg font-medium">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-base text-foreground/80 leading-relaxed">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </Section>

          {/* Mobile: booking button that stays at the bottom once the hero button has scrolled away */}
          <div
            className={`md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/95 backdrop-blur px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] transition-transform duration-300 ${
              showStickyCta ? "translate-y-0" : "translate-y-full"
            }`}
            aria-hidden={!showStickyCta}
          >
            <Button onClick={begin} tabIndex={showStickyCta ? 0 : -1} className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-xl py-6 text-base">
              <Calendar className="mr-2 h-4 w-4" />
              Book My Session · {PRICE_LABEL}
            </Button>
          </div>
          <div className="md:hidden h-20" aria-hidden="true" />
        </>
      )}

      <Footer />
    </div>
  );
};

export default PositiveCyclePlan;
