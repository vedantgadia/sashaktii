import { motion } from "framer-motion";
import { Heart, Check, X, Calendar, ShieldCheck, CheckCircle2 } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import CompatibilityForm from "@/components/CompatibilityForm";
import PaymentGateDialog from "@/components/PaymentGateDialog";
import { fadeInUp, stagger } from "@/lib/animations";
import { useEffect, useState } from "react";

const CALL_SLUG = "discovery-call";
const CALL_PRICE = { mrpInr: 999, saleInr: 999, offerLabel: "Refundable" };
const CALENDLY_BASE = "https://calendly.com/sashaktii/30min";

type Phase = "intro" | "compatibility" | "schedule" | "confirmed";
type Contact = { name?: string; email?: string; phone?: string; countryCode?: string };

const readSavedContact = (): Contact | null => {
  try {
    const raw = localStorage.getItem("sashaktii_call_contact");
    return raw ? (JSON.parse(raw) as Contact) : null;
  } catch {
    return null;
  }
};

const EmotionalMappingCall = () => {
  const [phase, setPhase] = useState<Phase>("intro");
  const [gateOpen, setGateOpen] = useState(false);
  const [contact, setContact] = useState<Contact>({});

  // If they already did the compatibility check (e.g. arrived from that page),
  // load their details so "Begin" jumps straight to scheduling.
  const [compatDone, setCompatDone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("compatibility_submitted") === "true") {
      setCompatDone(true);
      const saved = readSavedContact();
      if (saved) setContact(saved);
    }
  }, []);

  // While scheduling, listen for Calendly's "event_scheduled" message and then
  // open the payment step automatically.
  useEffect(() => {
    if (phase !== "schedule") return;
    const handler = (e: MessageEvent) => {
      if (typeof e.origin === "string" && e.origin.includes("calendly.com")) {
        const data = e.data as { event?: string };
        if (data?.event === "calendly.event_scheduled") {
          setGateOpen(true);
        }
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [phase]);

  const begin = () => {
    if (compatDone) setPhase("schedule");
    else setPhase("compatibility");
  };

  const calendlyUrl =
    contact.name || contact.email
      ? `${CALENDLY_BASE}?name=${encodeURIComponent(contact.name ?? "")}&email=${encodeURIComponent(contact.email ?? "")}`
      : CALENDLY_BASE;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PaymentGateDialog
        open={gateOpen}
        onOpenChange={setGateOpen}
        productSlug={CALL_SLUG}
        productTitle="Emotional Mapping Call with Archana"
        price={CALL_PRICE}
        mode="call"
        initialValues={contact}
        onUnlock={() => setPhase("confirmed")}
      />

      {/* ===== STEP: COMPATIBILITY ===== */}
      {phase === "compatibility" && (
        <section className="pt-28 pb-16 md:pb-24 px-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
            <LotusWatermark className="w-[400px] h-[400px]" />
          </div>
          <CompatibilityForm
            submitLabel="Continue to Pick a Time →"
            initialContact={contact}
            onComplete={(c) => {
              const saved = readSavedContact();
              setContact(saved ?? { name: c.name, email: c.email });
              setPhase("schedule");
              setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
            }}
          />
        </section>
      )}

      {/* ===== STEP: SCHEDULE (Calendly) ===== */}
      {phase === "schedule" && (
        <section className="pt-28 pb-16 md:pb-24 px-4">
          <div className="container mx-auto max-w-3xl">
            <div className="text-center mb-8">
              <p className="text-sm font-medium text-primary tracking-widest uppercase mb-3">Almost there</p>
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
                Pick a time for your call
              </h1>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Choose a slot below. Right after, you'll confirm your booking with the ₹999 payment. It's fully
                refundable, and counts towards any program you buy.
              </p>
            </div>
            <CalendlyEmbed url={calendlyUrl} title="" subtitle="" />
            <p className="text-center text-sm text-muted-foreground mt-6">
              Once you pick a time, the payment step opens automatically.{" "}
              <button onClick={() => setGateOpen(true)} className="text-primary font-medium hover:underline">
                Already picked a time? Pay now
              </button>
            </p>
          </div>
        </section>
      )}

      {/* ===== STEP: CONFIRMED ===== */}
      {phase === "confirmed" && (
        <section className="pt-28 pb-16 px-4 min-h-[70vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg w-full text-center"
          >
            <CheckCircle2 className="w-14 h-14 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">You're all set. 💛</h2>
            <p className="text-muted-foreground text-base mb-4">
              Your call is booked and your ₹999 is received. A confirmation with all the details is on its way to your
              inbox.
            </p>
            <p className="text-foreground/80 italic">
              Archana will read your answers before the call, so you never have to start from the beginning.
            </p>
          </motion.div>
        </section>
      )}

      {/* ===== INTRO (marketing) ===== */}
      {phase === "intro" && (
        <>
          <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 opacity-[0.04] pointer-events-none transform -translate-x-1/3 -translate-y-1/4">
              <LotusWatermark className="w-[450px] h-[450px]" />
            </div>
            <div className="container mx-auto max-w-4xl text-center">
              <motion.div initial="hidden" animate="visible" variants={stagger}>
                <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Your First Step</motion.p>
                <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
                  Emotional Mapping{" "}
                  <span className="text-secondary italic">Call</span>
                </motion.h1>
                <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
                  A private, no-pressure conversation with Archana. Not a sales call. A support-led clarity session designed to help you feel seen, heard, and understood.
                </motion.p>
                <motion.p variants={fadeInUp} className="text-base italic text-primary/80 mb-8">
                  You don't have to have everything figured out. Just show up as you are.
                </motion.p>
                <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
                  <Button onClick={begin} size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                    <Calendar className="mr-2 h-4 w-4" />
                    Reserve My Call · ₹999
                  </Button>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                    A few questions, pick a time, then ₹999 to confirm. Fully refundable.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </section>

          <section className="py-16 md:py-24 bg-card px-4">
            <div className="container mx-auto max-w-4xl">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-10">What Happens on the Call</motion.h2>
                <motion.div variants={fadeInUp} className="space-y-4 max-w-2xl mx-auto">
                  {[
                    "We listen, deeply and without judgment",
                    "We map your emotional landscape together",
                    "You gain clarity on what kind of support you actually need",
                    "You leave feeling seen, validated, and less alone",
                    "If there's a fit, we share relevant next steps, gently",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border/50">
                      <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                      <p className="text-foreground/80 text-base">{item}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </section>

          <section className="py-16 md:py-24 px-4">
            <div className="container mx-auto max-w-4xl">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:flex gap-8">
                <motion.div variants={fadeInUp} className="flex-1 p-8 rounded-2xl bg-primary/5 border border-primary/20 mb-6 md:mb-0">
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-5">This Call Is For You If…</h3>
                  <ul className="space-y-3">
                    {[
                      "You feel emotionally overwhelmed during fertility",
                      "You want support but don't know where to start",
                      "You need someone who truly understands this pain",
                      "You want to heal emotionally even during the journey",
                      "You want to clear your emotional blocks and accelerate your fertility journey",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-base text-foreground/80">
                        <Heart className="h-5 w-5 text-primary shrink-0 mt-0.5" /> {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div variants={fadeInUp} className="flex-1 p-8 rounded-2xl bg-card border border-border/50">
                  <h3 className="font-heading text-2xl font-semibold text-foreground mb-5">This Call May Not Be For You If…</h3>
                  <ul className="space-y-3">
                    {[
                      "You're looking for medical fertility advice",
                      "You need crisis mental health support (please seek a licensed professional)",
                      "You're not open to emotional healing work",
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-base text-muted-foreground">
                        <X className="h-5 w-5 text-muted-foreground/50 shrink-0 mt-0.5" /> {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            </div>
          </section>

          <section className="py-20 md:py-28 bg-primary/5 px-4">
            <div className="container mx-auto max-w-3xl text-center">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
                <motion.p variants={fadeInUp} className="text-lg italic text-primary mb-3">No pressure. Just support.</motion.p>
                <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">You Deserve to Be Heard</motion.h2>
                <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                  This 30-minute call is confidential and yours. Pay ₹999 to hold your slot. It's fully refundable, and counts towards any program you buy.
                </motion.p>
                <motion.div variants={fadeInUp}>
                  <Button onClick={begin} size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                    <Calendar className="mr-2 h-4 w-4" />
                    Reserve My Call · ₹999
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
};

export default EmotionalMappingCall;
