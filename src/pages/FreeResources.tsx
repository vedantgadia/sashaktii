import { motion } from "framer-motion";
import { Sparkles, Leaf, Heart, Send } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import heroArches from "@/assets/toolkit-hero-arches.jpg";
import TurnstileWidget, { resetTurnstile } from "@/components/TurnstileWidget";

const comingSoonItems = [
  { icon: Leaf, label: "Anxiety Reset Audio" },
  { icon: Heart, label: "Two-Week Wait Survival Guide" },
  { icon: Sparkles, label: "Self-Blame Release Worksheet" },
  { icon: Heart, label: "Partner Support Guide" },
  { icon: Leaf, label: "Emotional Mapping Quiz" },
  { icon: Sparkles, label: "TTC Emotional Wellness Workbook" },
];

const FreeResources = () => {
  const [form, setForm] = useState({ first_name: "", email: "" });
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [submitting, setSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.email.trim() || !phone.trim()) return;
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

    const { error } = await supabase.from("toolkit_interests").insert({
      email: form.email.trim(),
      first_name: form.first_name.trim(),
      source: "toolkit_interest",
    });

    if (error) {
      setSubmitting(false);
      if (error.code === "23505") {
        toast.success("You're already on the list! We'll notify you when it's ready. 💛");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
      return;
    }

    await supabase.functions.invoke("send-email", {
      body: {
        type: "toolkit",
        data: {
          first_name: form.first_name.trim(),
          email: form.email.trim(),
          phone: fullPhone,
        },
      },
    });

    setSubmitting(false);
    toast.success("You're on the list! We'll let you know when the toolkit is ready. 💛");
    setForm({ first_name: "", email: "" });
    setPhone("");
    resetTurnstile();
    setTurnstileToken(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-20 md:pt-24 relative overflow-hidden min-h-[85vh] flex items-center justify-center">
        <img
          src={heroArches}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/30" />

        <div className="container mx-auto max-w-6xl relative z-10 px-4 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Coming Soon Message */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="text-center lg:text-left"
            >
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-border/50"
              >
                <Sparkles className="h-4 w-4 text-secondary" />
                <span className="text-xs font-medium text-foreground tracking-wide uppercase">
                  Something Beautiful is Brewing
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-card leading-[1.1] mb-6"
              >
                Inner Calm{" "}
                <span className="text-secondary italic">Fertility</span>
                <br />
                Toolkit
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base md:text-lg text-card/90 max-w-lg mx-auto lg:mx-0 leading-relaxed mb-8"
              >
                A gentle, expert-led sanctuary designed to hold you through
                every step of your fertility journey. We're carefully crafting
                each resource with love.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap justify-center lg:justify-start gap-3"
              >
                {comingSoonItems.slice(0, 3).map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 bg-background/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/30 shadow-sm"
                  >
                    <item.icon className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs text-foreground font-medium">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: Express Interest Form */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
            >
              <motion.div
                variants={fadeInUp}
                className="bg-card/95 backdrop-blur-md rounded-2xl shadow-xl border border-border/50 p-8 md:p-10"
              >
                <div className="text-center mb-8">
                  <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-7 w-7 text-secondary" fill="currentColor" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2">
                    Be the First to Know
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    Express your interest and we'll send you the toolkit the
                    moment it's ready.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your full name"
                      maxLength={200}
                      value={form.first_name}
                      onChange={(e) =>
                        setForm({ ...form, first_name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      maxLength={255}
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5 tracking-wide">
                      Phone Number
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-24 px-2 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                      >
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
                      <input
                        type="tel"
                        placeholder="Phone number"
                        maxLength={20}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-secondary/30 focus:border-secondary/50 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <TurnstileWidget onVerify={handleTurnstileVerify} onExpire={() => setTurnstileToken(null)} className="flex justify-center" />

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full py-6 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-2"
                    disabled={submitting || !turnstileToken}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {submitting ? "Submitting..." : "Express Interest"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center pt-1">
                    No spam, ever. Just a gentle nudge when it's ready.
                  </p>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-28 px-4 bg-muted/20 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/4 translate-y-1/4">
          <LotusWatermark className="w-[500px] h-[500px]" />
        </div>
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-4 flex items-center justify-center gap-2"
            >
              <span>✦</span> What to Expect
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
            >
              Resources We're Crafting for You
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground max-w-lg mx-auto"
            >
              Each tool is being thoughtfully designed to nourish your nervous
              system and bring peace to the process.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {comingSoonItems.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-card rounded-2xl border border-border/50 p-6 text-center hover:shadow-md hover:border-secondary/20 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/15 transition-colors">
                  <item.icon className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-sm mb-1">
                  {item.label}
                </h3>
                <span className="inline-block text-[10px] font-medium text-secondary bg-secondary/10 rounded-full px-3 py-0.5 mt-2 uppercase tracking-wider">
                  Coming Soon
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FreeResources;
