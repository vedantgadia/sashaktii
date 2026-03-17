import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Calendar, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import TurnstileWidget, { resetTurnstile } from "@/components/TurnstileWidget";

const Webinar = () => {
  const [form, setForm] = useState({ first_name: "", email: "" });
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.email.trim()) return;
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

    const { error } = await supabase.from("webinar_registrations").insert(form);
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
    } else {
      toast.success("You're registered! We'll notify you when the date is set. 💛");
      setForm({ first_name: "", email: "" });
      resetTurnstile();
      setTurnstileToken(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">Free Webinar</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              From Survival to Safety:{" "}
              <span className="text-primary italic">3 Emotional Shifts Every IVF Couple Must Make</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              A free, compassionate webinar by Archana Khemka for women, men and couples who feel emotionally overwhelmed by fertility treatment and want a different way through.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 text-sm text-primary mb-8">
              <Calendar className="h-4 w-4" />
              <span>Date and time to be announced. Register to be notified.</span>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base" onClick={() => document.getElementById("register-form")?.scrollIntoView({ behavior: "smooth" })}>
                Register Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-10">What You'll Learn</motion.h2>
            <motion.div variants={fadeInUp} className="space-y-4 max-w-2xl mx-auto">
              {[
                "Why your nervous system holds the key to emotional safety during fertility",
                "The 3 emotional shifts that move you from survival mode to steadiness",
                "How to stop self-blame cycles and rebuild body trust",
                "What partners can do to support without fixing or avoiding",
                "A simple daily practice to calm anxiety during treatment",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border/50">
                  <Check className="h-5 w-5 text-primary mt-1 shrink-0" />
                  <p className="text-foreground/80 text-base leading-relaxed">{item}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">This Webinar Is For You If…</motion.h2>
            <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {[
                "You feel emotionally exhausted by fertility treatment",
                "Your relationship is strained by the journey",
                "You keep blaming yourself or your body",
                "You're scared to hope again",
                "You want support but not pressure",
                "You feel alone in this struggle",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg">
                  <Heart className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <p className="text-base text-muted-foreground">{item}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="register-form" className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Save Your Seat</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              This is a safe, free space. No hard selling. Just real emotional support and clarity for your journey.
            </motion.p>
            <motion.form variants={fadeInUp} className="max-w-sm mx-auto space-y-4" onSubmit={handleRegister}>
              <input type="text" placeholder="Your first name" maxLength={200} value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              <input type="email" placeholder="Your email address" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              <TurnstileWidget onVerify={handleTurnstileVerify} onExpire={() => setTurnstileToken(null)} className="flex justify-center" />
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 py-6 rounded-xl" disabled={submitting || !turnstileToken}>
                {submitting ? "Registering..." : "Register Free"} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe anytime.</p>
            </motion.form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Webinar;
