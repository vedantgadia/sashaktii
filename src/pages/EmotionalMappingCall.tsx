import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Check, X, Calendar } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import TurnstileWidget, { resetTurnstile } from "@/components/TurnstileWidget";

const EmotionalMappingCall = () => {
  const [showForm, setShowForm] = useState(false);
  const [showCalendly, setShowCalendly] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    if (!turnstileToken) {
      toast.error("Please complete the verification check.");
      return;
    }
    setSubmitting(true);

    const { data: verifyData, error: verifyError } = await supabase.functions.invoke("verify-turnstile", {
      body: { token: turnstileToken },
    });
    if (verifyError || !verifyData?.success) {
      setSubmitting(false);
      toast.error("Verification failed. Please try again.");
      resetTurnstile();
      setTurnstileToken(null);
      return;
    }

    const { error } = await supabase.from("call_bookings").insert(form);
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
    } else {
      toast.success("Your details have been saved! Now pick a time below. 💛");
      setForm({ name: "", email: "", phone: "", message: "" });
      setShowForm(false);
      setShowCalendly(true);
      resetTurnstile();
      setTurnstileToken(null);
    }
  };

  const BookingForm = () => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-card rounded-2xl border border-border/50 p-8 max-w-md w-full relative">
        <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
          <X className="h-5 w-5" />
        </button>
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">Book Your Free Call</h3>
        <p className="text-sm text-muted-foreground mb-6">Fill in your details and we'll reach out to schedule your 30-minute Emotional Mapping Call.</p>
        <form onSubmit={handleBook} className="space-y-4">
          <input type="text" placeholder="Your full name" maxLength={200} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
          <input type="email" placeholder="Your email" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
          <input type="tel" placeholder="Phone number (optional)" maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
          <textarea rows={3} placeholder="Anything you'd like us to know? (optional)" maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
          <TurnstileWidget onVerify={handleTurnstileVerify} onExpire={() => setTurnstileToken(null)} className="flex justify-center" />
          <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 py-6 rounded-xl" disabled={submitting || !turnstileToken}>
            {submitting ? "Submitting..." : "Request My Free Call"}
          </Button>
        </form>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {showForm && <BookingForm />}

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
              A free, private, no-pressure conversation with Archana. Not a sales call. A support-led clarity session designed to help you feel seen, heard, and understood.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-base italic text-primary/80 mb-8">
              You don't have to have everything figured out. Just show up as you are.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                <Link to="/contact">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Your Free Call
                </Link>
              </Button>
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
                "We listen — deeply and without judgment",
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
              This 30-minute call is free, confidential, and yours. Book it when you're ready.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                <Link to="/contact">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Your Free Call
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {showCalendly && (
        <section className="py-12 md:py-20 px-4 bg-card" id="calendly">
          <div className="container mx-auto max-w-3xl">
            <CalendlyEmbed
              title="Pick a Time That Works for You"
              subtitle="Choose a convenient 30-minute slot for your free Emotional Mapping Call."
            />
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default EmotionalMappingCall;
