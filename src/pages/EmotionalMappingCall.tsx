import { motion } from "framer-motion";
import { Heart, Check, X, Calendar, ShieldCheck } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import PaymentGateDialog from "@/components/PaymentGateDialog";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { getLead } from "@/lib/analytics";
import { useEffect, useState } from "react";

const CALL_SLUG = "discovery-call";
const CALL_PRICE = { mrpInr: 999, saleInr: 999, offerLabel: "Refundable Deposit" };
const CALENDLY_BASE = "https://calendly.com/sashaktii/30min";

const EmotionalMappingCall = () => {
  const [paid, setPaid] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [buyer, setBuyer] = useState<{ name?: string; email?: string }>({});

  // Restore a paid booking from this session (so a refresh keeps Calendly visible).
  useEffect(() => {
    if (sessionStorage.getItem(`purchased_${CALL_SLUG}`)) {
      setPaid(true);
      setBuyer(getLead() ?? {});
    }
  }, []);

  const handleUnlocked = async () => {
    const lead = getLead() ?? {};
    setBuyer(lead);
    setPaid(true);
    // Record the paid booking (best-effort).
    if (lead.email) {
      await supabase
        .from("call_bookings")
        .insert({
          name: lead.name ?? "",
          email: lead.email,
          phone: "",
          message: "Paid Emotional Mapping Call (Rs 999 commitment deposit)",
        })
        .then(() => {}, () => {});
    }
    // Reveal + scroll to Calendly.
    setTimeout(() => {
      document.getElementById("calendly")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 300);
  };

  const calendlyUrl = buyer.name || buyer.email
    ? `${CALENDLY_BASE}?name=${encodeURIComponent(buyer.name ?? "")}&email=${encodeURIComponent(buyer.email ?? "")}`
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
        onUnlock={handleUnlocked}
      />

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
            {!paid && (
              <motion.div variants={fadeInUp} className="flex flex-col items-center gap-3">
                <Button
                  onClick={() => setGateOpen(true)}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Reserve My Call · ₹999
                </Button>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                  ₹999 refundable commitment deposit, fully adjustable against any program.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* If already paid, surface the scheduler right at the top too */}
      {paid && (
        <section className="py-8 md:py-12 px-4 bg-card" id="calendly">
          <div className="container mx-auto max-w-3xl">
            <CalendlyEmbed
              url={calendlyUrl}
              title="Pick a Time That Works for You"
              subtitle="Your slot is reserved. Choose a convenient 30-minute time below."
            />
          </div>
        </section>
      )}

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
              This 30-minute call is confidential and yours. The ₹999 deposit simply holds your slot and is fully adjustable against any program, or refunded if we can't connect.
            </motion.p>
            {!paid && (
              <motion.div variants={fadeInUp}>
                <Button
                  onClick={() => setGateOpen(true)}
                  size="lg"
                  className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Reserve My Call · ₹999
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmotionalMappingCall;
