import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Download, Heart, BookOpen, Headphones, FileText, Users, Clock, Play, ChevronRight } from "lucide-react";
import heroArches from "@/assets/toolkit-hero-arches.jpg";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { toast } from "sonner";

import toolkitAudio from "@/assets/toolkit-anxiety-audio.jpg";
import toolkitTww from "@/assets/toolkit-tww-guide.jpg";
import toolkitSelfBlame from "@/assets/toolkit-self-blame.jpg";
import toolkitPartner from "@/assets/toolkit-partner-support.jpg";
import toolkitMapping from "@/assets/toolkit-emotional-mapping.jpg";

const resources = [
  {
    image: toolkitAudio,
    badge: "Audio Guide",
    badgeColor: "bg-primary text-primary-foreground",
    title: "Anxiety Reset Audio",
    desc: "Calming vocal guidance for instant peace during high-stress moments.",
    meta: "5 Minutes",
    metaIcon: Clock,
    actionIcon: Play,
    large: true,
  },
  {
    image: toolkitTww,
    badge: "PDF Guide",
    badgeColor: "bg-accent text-accent-foreground",
    title: "Two-Week Wait Survival Guide",
    desc: "Mindful strategies for navigating the emotional peaks and valleys of the hardest 14 days.",
    meta: "Digital Guide",
    metaIcon: FileText,
    actionIcon: Download,
    large: true,
  },
  {
    image: toolkitSelfBlame,
    badge: "Worksheet",
    badgeColor: "bg-primary text-primary-foreground",
    title: "Self-Blame Release",
    desc: "Reflective prompts designed to foster self-compassion.",
    meta: "Printable",
    metaIcon: FileText,
    actionIcon: FileText,
    large: false,
  },
  {
    image: toolkitPartner,
    badge: "Relationship",
    badgeColor: "bg-secondary text-secondary-foreground",
    title: "Partner Support",
    desc: "Strengthening your bond and communication during TTC.",
    meta: "Support Guide",
    metaIcon: Heart,
    actionIcon: Users,
    large: false,
  },
  {
    image: toolkitMapping,
    badge: "Quiz",
    badgeColor: "bg-accent text-accent-foreground",
    title: "Emotional Mapping",
    desc: "Discover your unique emotional landscape with tailored tips.",
    meta: "5 Minute Quiz",
    metaIcon: Clock,
    actionIcon: ChevronRight,
    large: false,
  },
];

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

      {/* Hero */}
      <section className="pt-20 md:pt-24 pb-16 md:pb-24 px-4 relative overflow-hidden min-h-[70vh] flex items-center justify-center">
        <img src={heroArches} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/20" />
        <div className="container mx-auto max-w-5xl relative z-10 flex justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="bg-card/90 backdrop-blur-sm rounded-2xl shadow-lg border border-border/50 px-8 py-12 md:px-16 md:py-16 max-w-xl text-center"
          >
            <motion.p variants={fadeInUp} className="text-xs font-medium text-primary tracking-[0.25em] uppercase mb-6 flex items-center justify-center gap-2">
              <span>✦</span> Your Sacred Space
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight mb-5">
              Inner Calm{" "}
              <span className="text-primary italic">Fertility</span>
              <br />Toolkit
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-sm md:text-base text-muted-foreground max-w-md mx-auto leading-relaxed mb-8">
              A gentle, expert-led sanctuary designed to hold you through every step of your fertility journey. Softness for your heart, clarity for your mind.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" className="rounded-xl px-8" asChild>
                <a href="#download">Begin Your Journey</a>
              </Button>
              <Button variant="outline" size="lg" className="rounded-xl px-8" asChild>
                <a href="#resources">Learn More</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What's Inside */}
      <section id="resources" className="py-16 md:py-24 px-4 bg-muted/20">
        <div className="container mx-auto max-w-5xl">
          {/* Gradient accent line */}
          <div className="h-1 w-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent mb-10" />
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={stagger} className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
                What's Inside Your<br />Toolkit
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground max-w-md">
                Curated resources to nourish your nervous system and bring peace to the process.
              </motion.p>
            </div>
            <motion.div variants={fadeInUp}>
              <a href="#download" className="text-primary font-semibold text-xs uppercase tracking-[0.15em] flex items-center gap-1.5 hover:gap-2.5 transition-all">
                Explore All Resources <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Top row — 2 large cards */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {resources.filter(r => r.large).map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-lg ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <item.metaIcon className="h-3.5 w-3.5" /> {item.meta}
                    </span>
                    <span className="h-9 w-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer">
                      <item.actionIcon className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom row — 3 smaller cards */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.filter(r => !r.large).map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="relative h-44 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  <span className={`absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-lg ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-base text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wide">
                      <item.metaIcon className="h-3.5 w-3.5" /> {item.meta}
                    </span>
                    <span className="h-8 w-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors cursor-pointer">
                      <item.actionIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Download CTA */}
      <section id="download" className="py-20 md:py-28 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="bg-primary/5 rounded-2xl border border-primary/20 p-10 md:p-14 text-center">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Download Your Toolkit</motion.h2>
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
              <Button type="submit" size="lg" className="w-full py-6 rounded-xl" disabled={submitting}>
                <Download className="mr-2 h-4 w-4" />
                {submitting ? "Sending..." : "Send Me the Toolkit"}
              </Button>
              <p className="text-xs text-muted-foreground">We respect your privacy. Unsubscribe anytime.</p>
            </motion.form>
          </motion.div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Coming Soon</motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground mb-10">More resources are being created for you.</motion.p>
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
