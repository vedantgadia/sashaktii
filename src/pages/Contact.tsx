import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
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

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", inquiry_type: "General Inquiry", message: "" });
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() || !phone.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (!turnstileToken) {
      toast.error("Please complete the verification check.");
      return;
    }
    setSubmitting(true);

    // Verify turnstile token server-side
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

    const fullPhone = `${countryCode} ${phone.trim()}`;
    const { error } = await supabase.from("contact_submissions").insert(form);
    if (error) {
      setSubmitting(false);
      toast.error("Something went wrong. Please try again.");
      return;
    }

    await supabase.functions.invoke("send-email", {
      body: { type: "contact", data: { ...form, phone: fullPhone } }
    });

    setSubmitting(false);
    toast.success("Message sent! We'll get back to you soon. 💛");
    setSubmitted(true);
    setForm({ name: "", email: "", inquiry_type: "General Inquiry", message: "" });
    setPhone("");
    resetTurnstile();
    setTurnstileToken(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 md:pb-24 px-4 py-[96px] md:pt-[144px] relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
          <LotusWatermark className="w-[400px] h-[400px]" />
        </div>
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Get in Touch</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              We're Here When{" "}
              <span className="text-secondary italic">You're Ready</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-xl mx-auto">
              Whether you have a question, want to explore support, or are interested in collaboration, we'd love to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl md:flex gap-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:w-3/5 mb-10 md:mb-0">
            <motion.form variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Name *</label>
                <input type="text" placeholder="First and last name" maxLength={200} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email *</label>
                <input type="email" placeholder="your@email.com" maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone *</label>
                <div className="flex gap-2">
                  <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className="w-24 px-2 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+61">+61</option>
                    <option value="+971">+971</option>
                    <option value="+65">+65</option>
                    <option value="+49">+49</option>
                    <option value="+33">+33</option>
                    <option value="+81">+81</option>
                    <option value="+86">+86</option>
                  </select>
                  <input type="tel" placeholder="Phone number" maxLength={20} value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Message *</label>
                <textarea rows={5} placeholder="Share what's on your heart — we'll respond with care." maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" required />
              </div>
              <TurnstileWidget onVerify={handleTurnstileVerify} onExpire={() => setTurnstileToken(null)} className="flex justify-center" />
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 py-6 rounded-xl" disabled={submitting || !turnstileToken}>
                {submitting ? "Sending..." : "Send Message"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">We usually respond within 24–48 hours.</p>
            </motion.form>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:w-2/5 space-y-6">
            <motion.div variants={fadeInUp} className="p-6 rounded-xl bg-primary/5 border border-primary/20">
              <Mail className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-heading font-semibold text-foreground mb-1">Email</h3>
              <p className="text-base text-muted-foreground">hello@sashaktii.com</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-6 rounded-xl bg-card border border-border/50">
              <MessageCircle className="h-5 w-5 text-secondary mb-3" />
              <h3 className="font-heading font-semibold text-foreground mb-1">Support</h3>
              <p className="text-base text-muted-foreground">All our services are offered online — available worldwide.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSubmitted(false)}>
          <div className="bg-card rounded-2xl border border-border/50 p-6 max-w-lg w-full relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSubmitted(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-xl">✕</button>
            <CalendlyEmbed
              title="Want to Talk? Book a Call"
              subtitle="If you'd like to speak with Archana directly, pick a time below."
            />
          </div>
        </div>
      )}

      <Footer />
    </div>);

};

export default Contact;