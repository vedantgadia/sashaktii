import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Download, Heart, BookOpen, Headphones, FileText, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { toast } from "sonner";

const FreeResources = () => {
  const [form, setForm] = useState({ first_name: "", email: "" });
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [submitting, setSubmitting] = useState(false);

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.first_name.trim() || !form.email.trim() || !phone.trim()) return;
    setSubmitting(true);
    const { error } = await supabase.from("newsletter_subscribers").insert({ email: form.email.trim(), first_name: form.first_name.trim(), source: "toolkit" });
    if (error) {
      setSubmitting(false);
      if (error.code === "23505") toast.success("You already have access! Check your email. 💛");
      else toast.error("Something went wrong. Please try again.");
      return;
    }

    const fullPhone = `${countryCode} ${phone.trim()}`;
    // Send emails via edge function
    await supabase.functions.invoke("send-email", {
      body: { type: "toolkit", data: { first_name: form.first_name.trim(), email: form.email.trim(), phone: fullPhone } },
    });

    setSubmitting(false);
    toast.success("Toolkit is on its way to your inbox! 💛");
    setForm({ first_name: "", email: "" });
    setPhone("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Free Support</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Inner Calm Fertility{" "}
              <span className="text-primary italic">Toolkit</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              A free collection of emotional healing resources designed to bring you calm, clarity, and compassion — right where you are today.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm italic text-primary/80">
              No pressure. No spam. Just support that actually helps.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-card px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">What's Inside the Toolkit</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Headphones, title: "Anxiety Reset Audio", desc: "A gentle guided audio to help calm your nervous system in moments of overwhelm." },
              { icon: FileText, title: "Two-Week Wait Survival Guide", desc: "Practical emotional tools for the hardest waiting period of your cycle." },
              { icon: Heart, title: "Self-Blame Release Worksheet", desc: "A compassionate worksheet to help you let go of guilt and shame." },
              { icon: Users, title: "Partner Support Guide", desc: "Simple ways for your partner to show up — even when they don't have the words." },
              { icon: BookOpen, title: "Emotional Mapping Quiz", desc: "Understand where you are emotionally and what kind of support you need most." },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-6 rounded-xl bg-background border border-border/50">
                <item.icon className="h-6 w-6 text-primary mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="bg-primary/5 rounded-2xl border border-primary/20 p-10 md:p-14 text-center">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Download Your Free Toolkit</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-md mx-auto mb-8 leading-relaxed">
              Enter your details and we'll send it straight to your inbox. You deserve this support.
            </motion.p>
            <motion.form variants={fadeInUp} className="max-w-sm mx-auto space-y-4" onSubmit={handleDownload}>
              <input type="text" placeholder="Your first name" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              <input type="email" placeholder="Your email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              <div className="flex gap-2">
                <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} className="w-24 px-2 py-3 rounded-xl border border-border bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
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
                <input type="tel" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" required />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 py-6 rounded-xl" disabled={submitting}>
                <Download className="mr-2 h-4 w-4" />
                {submitting ? "Sending..." : "Send Me the Toolkit"}
              </Button>
              <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe anytime.</p>
            </motion.form>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Coming Soon</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-10">More free resources are being created for you.</motion.p>
            <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {["TTC Emotional Wellness Workbook", "IVF Emotional Care Guide", "Miscarriage Healing Prompts", "Calm Waiting Ritual PDF"].map((item, i) => (
                <div key={i} className="p-4 rounded-xl bg-background border border-border/50 text-sm text-muted-foreground">{item}</div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FreeResources;
