import { motion } from "framer-motion";
import { Heart, Check, Calendar, ShieldCheck, CheckCircle2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import LotusWatermark from "@/components/LotusWatermark";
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
    title: "Clarity on what's really holding you back.",
    body: "The thoughts and beliefs that have been weighing on you, finally seen for what they are.",
  },
  {
    title: "Your own personal affirmations.",
    body: "You create them during the session, so they truly belong to you, and you get them in writing to carry with you.",
  },
  {
    title: "A plan for this month.",
    body: "What to change, what to let go of, and what to start, so this month feels different from the last one.",
  },
  {
    title: "The things you've been putting off, finally feeling doable.",
    body: "Often the answers are right in front of us. We just need someone to help us see them.",
  },
];

const forYouIf = [
  "Trying to conceive naturally",
  "Going through IUI or IVF",
  "Freezing your eggs",
  "Trying again after a miscarriage or loss",
  "Living with PCOS or PCOD",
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

  const BookButton = () => (
    <Button onClick={begin} size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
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
          <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 opacity-[0.04] pointer-events-none transform -translate-x-1/3 -translate-y-1/4">
              <LotusWatermark className="w-[450px] h-[450px]" />
            </div>
            <div className="container mx-auto max-w-4xl text-center">
              <motion.div initial="hidden" animate="visible" variants={stagger}>
                <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
                  Your First Step
                </motion.p>
                <motion.h1
                  variants={fadeInUp}
                  className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6"
                >
                  The <span className="text-secondary italic">Positive Cycle</span> Plan
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-xl md:text-2xl font-heading text-foreground max-w-2xl mx-auto mb-3">
                  You can't control the result. You can control how you go into it.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
                  In 45 minutes, we find what to change this month so your next cycle feels different.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-base italic text-primary/80 mb-8">
                  Imagine starting this month with a clear plan instead of another anxious wait.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
                  <BookButton />
                  <p className="text-sm text-muted-foreground">A private 45-minute online session with Archana</p>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* What is a positive cycle? */}
          <Section className="bg-card">
            <H2>What is a positive cycle?</H2>
            <motion.div variants={fadeInUp} className="space-y-5 text-lg text-foreground/80 leading-relaxed text-center">
              <p className="font-medium text-foreground">A positive cycle isn't only about a test result.</p>
              <p>
                It's a month where you feel strong instead of scared. Clear instead of confused. Like yourself again,
                instead of someone just waiting for the next report.
              </p>
              <p>
                Whether you're trying for a baby, starting treatment, healing after a loss, or still deciding what's
                right for you, a positive cycle is one where you move forward feeling sure of yourself.
              </p>
            </motion.div>
          </Section>

          {/* What you'll walk away with */}
          <Section>
            <H2>What you'll walk away with</H2>
            <motion.div variants={fadeInUp} className="space-y-4">
              {takeaways.map((t) => (
                <div key={t.title} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border/50">
                  <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <p className="text-foreground/80 text-base">
                    <strong className="text-foreground">{t.title}</strong> {t.body}
                  </p>
                </div>
              ))}
            </motion.div>
            <motion.div variants={fadeInUp} className="mt-8 p-6 rounded-2xl bg-secondary/10 border border-secondary/30">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-2 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-secondary" /> Bonus: a live guided meditation, just for you
              </h3>
              <p className="text-foreground/80">
                We do it together during the session, and you get the recording to keep. It's something your heart will
                remember long after the call ends.
              </p>
            </motion.div>
          </Section>

          {/* For you if */}
          <Section className="bg-primary/5">
            <H2>This session is for you if you are…</H2>
            <motion.div variants={fadeInUp} className="md:flex gap-8">
              <ul className="flex-1 space-y-3 mb-8 md:mb-0">
                {forYouIf.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-base text-foreground/80">
                    <Heart className="h-5 w-5 text-primary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
              <div className="flex-1 p-6 rounded-2xl bg-background border border-border/50 self-start">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4">And if you're feeling…</h3>
                <ul className="space-y-3">
                  {feelingIf.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-base text-foreground/80">
                      <Heart className="h-5 w-5 text-secondary shrink-0 mt-0.5" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </Section>

          {/* Not for you if */}
          <Section>
            <H2>This session is not for you if…</H2>
            <motion.div variants={fadeInUp} className="space-y-4 text-lg text-foreground/80 text-center leading-relaxed">
              <p className="font-medium text-foreground">
                You want things to change, but you're not ready to change anything yourself.
              </p>
              <p>
                If you'd rather stay where you are because it feels familiar, even when it hurts, this session will feel
                uncomfortable. It's made for women who are ready to try something different this month.
              </p>
            </motion.div>
          </Section>

          {/* Why Archana */}
          <Section className="bg-card">
            <H2>Why Archana?</H2>
            <motion.div variants={fadeInUp} className="space-y-5 text-lg text-foreground/80 leading-relaxed">
              <p>
                I spent four years trying to conceive, including going through IVF. I know the hoping, the waiting, the
                crash, and the starting over. I know what it feels like when everyone around you loves you, but nobody
                really understands.
              </p>
              <p>Today I'm a mother of twins, and I've spoken with 100+ women on this journey.</p>
              <p className="text-center pt-2">
                <strong className="text-foreground">
                  ICF MCC Trained Coach · NLP Master Practitioner · EFT · Ho'oponopono · Heal Your Life
                </strong>
                <br />
                <span className="italic">And most of all, lived experience.</span>
              </p>
            </motion.div>
          </Section>

          {/* Safe space */}
          <Section>
            <H2>Your safe space</H2>
            <motion.div variants={fadeInUp} className="space-y-5 text-lg text-foreground/80 leading-relaxed text-center">
              <p>
                This 45 minutes is only for you. Please join from a quiet place where you can be alone and speak freely,
                with no interruptions and no holding back.
              </p>
              <p>
                Many women find this so helpful that they want their partner to experience it too. They're welcome to book a
                session of their own.
              </p>
              <p className="italic text-primary/80">
                Feel more at home in Hindi? We can have our whole conversation in Hindi.
              </p>
            </motion.div>
          </Section>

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
          <Section className="bg-card">
            <H2>How to book</H2>
            <motion.ol variants={fadeInUp} className="space-y-4 max-w-2xl mx-auto">
              {[
                {
                  t: "Fill in the short compatibility form.",
                  b: "It helps me understand you before we meet, so we can make the most of your 45 minutes.",
                },
                { t: `Pay ${PRICE_LABEL}`, b: "" },
                { t: "Choose your slot.", b: "Your Google Meet link arrives as soon as you book." },
              ].map((step, i) => (
                <li key={step.t} className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border/50">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                    {i + 1}
                  </span>
                  <p className="text-foreground/80 text-base pt-1">
                    <strong className="text-foreground">{step.t}</strong> {step.b}
                  </p>
                </li>
              ))}
            </motion.ol>
            <motion.div variants={fadeInUp} className="mt-8 space-y-2 text-center text-sm text-muted-foreground italic">
              <p>
                Already paid but haven't filled the form?{" "}
                <Link to="/compatibility-check" className="text-primary not-italic font-medium hover:underline">
                  Please fill it before your session.
                </Link>
              </p>
              <p>
                Can't find a time that works for you? Email{" "}
                <a href="mailto:hello@sashaktii.com" className="text-primary not-italic font-medium hover:underline">
                  hello@sashaktii.com
                </a>{" "}
                with the times that suit you, and I'll find one for us.
              </p>
            </motion.div>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-col items-center gap-3">
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                {TERMS_NOTE}
              </p>
              <BookButton />
            </motion.div>
          </Section>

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
        </>
      )}

      <Footer />
    </div>
  );
};

export default PositiveCyclePlan;
