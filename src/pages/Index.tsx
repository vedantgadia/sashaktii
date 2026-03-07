import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Shield, Flower2, Users, ArrowRight, Sparkles, HandHeart, Brain, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { fadeInUp, stagger } from "@/lib/animations";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-20 md:pb-28 px-4 relative overflow-hidden">
        {/* Subtle decorative blobs */}
        <div className="absolute top-20 -left-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-32 w-80 h-80 rounded-full bg-secondary/8 blur-3xl pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.p variants={fadeInUp} className="text-sm md:text-base font-medium text-primary tracking-[0.2em] uppercase mb-6">
              Emotional Healing for Fertility Journeys
            </motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-foreground leading-[1.1] mb-6">
              You Don't Have to Lose{" "}
              <span className="text-primary italic">Yourself</span>{" "}
              While Trying to Become a{" "}
              <span className="text-secondary italic">Mother</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-4 leading-relaxed">
              SaShaktii helps women and couples feel emotionally safe, whole, and supported during fertility struggles — so the journey becomes less punishing and more peaceful.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm italic text-primary/80 mb-10">
              Founded by Archana Khemka — Emotional Creation Mentor & Mother of Twins
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-base px-8 py-6 rounded-xl shadow-[var(--shadow-elevated)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
                <Link to="/emotional-mapping-call">
                  Book a Free Emotional Mapping Call
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 text-base px-8 py-6 rounded-xl backdrop-blur-sm">
                <Link to="/free-resources">
                  Download Free Toolkit
                  <Heart className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Resonance */}
      <section className="py-16 md:py-24 px-4 relative" style={{ background: 'var(--gradient-card)' }}>
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center"
          >
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-[0.2em] uppercase mb-4">
              If This Sounds Like You
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12">
              You're Not Alone in Feeling This Way
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {[
              "My body feels like it betrayed me.",
              "I'm tired of being strong all the time.",
              "This journey is hurting my relationship.",
              "I feel alone even when people are around me.",
              "I'm scared to hope again.",
              "I don't recognize myself anymore.",
              "I keep blaming myself.",
              "I don't just want a baby. I want to feel whole again.",
            ].map((text, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex items-start gap-3 p-5 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 hover:border-secondary/30 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
              >
                <Quote className="h-4 w-4 mt-1 text-secondary/60 shrink-0" />
                <p className="text-foreground/80 italic text-sm md:text-base leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-10 text-primary font-medium"
          >
            If any of this resonates — you've found a safe place.
          </motion.p>
        </div>
      </section>

      {/* The Real Problem */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              Fertility Is Not Just Medical.{" "}
              <span className="text-primary italic">It Is Emotional.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Women receive medical protocols, medications, and procedures — but almost no one addresses the emotional weight of it all. The anxiety, the grief, the waiting, the self-blame, the relationship strain. These are real. And they deserve real support.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Brain,
                title: "Nervous System Dysregulation",
                desc: "Constant anxiety, hypervigilance, and emotional overwhelm keep your body in survival mode.",
              },
              {
                icon: Heart,
                title: "Emotional Isolation",
                desc: "Shame, silence, and social pressure create deep loneliness — even surrounded by people.",
              },
              {
                icon: Users,
                title: "Relationship Strain",
                desc: "Grief, timing pressure, and unspoken pain can quietly damage the relationship you need most.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-8 rounded-2xl bg-card border border-border/50 text-center shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 group"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 mb-5 group-hover:bg-primary/15 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What SaShaktii Helps With */}
      <section className="py-16 md:py-24 px-4 relative" style={{ background: 'var(--gradient-card)' }}>
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-[0.2em] uppercase mb-4">
              How We Support You
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              What SaShaktii Helps You With
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Not pressure for the outcome — support for the journey.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[
              { icon: Shield, title: "Emotional Safety", desc: "Create a felt sense of safety in your body and mind during treatment." },
              { icon: Brain, title: "Nervous System Regulation", desc: "Move from survival mode to a calmer, steadier emotional state." },
              { icon: HandHeart, title: "Self-Blame Release", desc: "Let go of guilt, shame, and the belief that something is wrong with you." },
              { icon: Flower2, title: "Body Trust Rebuilding", desc: "Reconnect with your body as an ally, not an enemy." },
              { icon: Sparkles, title: "Hope Without Pressure", desc: "Hold space for possibility without toxic positivity or forced optimism." },
              { icon: Users, title: "Relationship Support", desc: "Strengthen the bond with your partner through grief, waiting, and uncertainty." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="flex items-start gap-4 p-6 rounded-xl bg-background/80 backdrop-blur-sm border border-border/50 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/30 shrink-0">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-semibold text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Framework Preview */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-[0.2em] uppercase mb-4">
              Our Method
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              The Inner Bloom™ Framework
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A structured, compassionate pathway from emotional survival to inner steadiness.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-4 gap-5"
          >
            {[
              { phase: "01", title: "Stabilize", desc: "Find ground. Calm the nervous system. Create emotional safety.", color: "bg-primary/10 text-primary" },
              { phase: "02", title: "Strengthen", desc: "Rebuild self-worth. Release blame. Restore inner identity.", color: "bg-secondary/10 text-secondary" },
              { phase: "03", title: "Align", desc: "Reconnect body, mind, and relationship. Build trust within.", color: "bg-accent/30 text-accent-foreground" },
              { phase: "04", title: "Bloom", desc: "Live fully while trying. Hold hope with peace, not pressure.", color: "bg-primary/10 text-primary" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="text-center p-7 rounded-2xl bg-card border border-border/50 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300"
              >
                <span className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${item.color} font-heading text-lg font-bold mb-4`}>
                  {item.phase}
                </span>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-10"
          >
            <Button asChild variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
              <Link to="/framework">
                Learn About Our Framework
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Founder Snapshot */}
      <section className="py-16 md:py-24 px-4 relative overflow-hidden" style={{ background: 'var(--gradient-card)' }}>
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="md:flex items-center gap-12"
          >
            <motion.div variants={fadeInUp} className="md:w-2/5 mb-8 md:mb-0">
              <div className="aspect-[3/4] rounded-2xl bg-secondary/15 flex items-center justify-center shadow-[var(--shadow-elevated)]">
                <Flower2 className="h-16 w-16 text-secondary/40" />
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="md:w-3/5">
              <p className="text-sm font-medium text-primary tracking-[0.2em] uppercase mb-3">Meet the Founder</p>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-5">
                Archana Khemka
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I know this pain — because I lived it. Multiple treatment cycles, emotional exhaustion, relationship strain, social pressure, and the quiet grief of not recognizing myself anymore.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I created SaShaktii because I realized that while medicine supported my body, no one supported my heart. Women deserve structured emotional care during fertility — not silence and strength-shaming.
              </p>
              <p className="text-sm italic text-primary mb-6">
                Emotional Creation Mentor · EFT Practitioner · Mother of Twins
              </p>
              <Button asChild variant="outline" className="border-primary/30 text-primary hover:bg-primary/5">
                <Link to="/about">
                  Read My Full Story
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Start Here / Offer Path */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Where Would You Like to Begin?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto">
              No pressure. Just options that meet you where you are.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "Free Toolkit",
                desc: "Download the Inner Calm Fertility Toolkit — with guided audio, worksheets, and partner support resources.",
                cta: "Download Free",
                path: "/free-resources",
                accent: "bg-accent/20",
              },
              {
                title: "Join the Webinar",
                desc: "Watch 'From Survival to Safety' — 3 emotional shifts every IVF couple must make.",
                cta: "Register Free",
                path: "/webinar",
                accent: "bg-secondary/8",
              },
              {
                title: "Book a Call",
                desc: "A free, private Emotional Mapping Call — no pressure, just clarity and compassion.",
                cta: "Book Your Call",
                path: "/emotional-mapping-call",
                accent: "bg-primary/8",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={`p-8 rounded-2xl ${item.accent} border border-border/30 flex flex-col shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300`}
              >
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{item.desc}</p>
                <Button asChild className="bg-primary hover:bg-primary/90 w-full shadow-[var(--shadow-soft)]">
                  <Link to={item.path}>
                    {item.cta}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 px-4" style={{ background: 'var(--gradient-card)' }}>
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-[0.2em] uppercase mb-4">
              Stories of Healing
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Voices From the Journey
            </motion.h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              {
                quote: "For the first time in two years, I stopped blaming myself. Archana gave me the language and tools to hold myself with compassion instead of punishment.",
                name: "A.",
                context: "After 3 IVF cycles",
              },
              {
                quote: "This work saved my marriage. We were drowning in silence and grief. Now we talk, we hold each other, and we face this together.",
                name: "R. & S.",
                context: "Couple navigating fertility",
              },
              {
                quote: "I felt like my body had betrayed me. SaShaktii helped me see that my body was asking for safety, not punishment. That shift changed everything.",
                name: "M.",
                context: "Healing after miscarriage",
              },
              {
                quote: "I didn't need someone to fix me. I needed someone who understood. Archana was that person. This space is what every woman going through fertility treatment deserves.",
                name: "P.",
                context: "IVF journey support",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-7 rounded-2xl bg-background/80 backdrop-blur-sm border border-border/50 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300"
              >
                <Quote className="h-5 w-5 text-secondary/40 mb-4" />
                <p className="text-foreground/80 italic leading-relaxed mb-5">{item.quote}</p>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-semibold text-foreground">{item.name}</span>
                  <span className="text-muted-foreground text-sm">· {item.context}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mt-10"
          >
            <Button asChild variant="outline" className="border-secondary/30 text-secondary hover:bg-secondary/5">
              <Link to="/testimonials">Read More Stories</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Why This Is Different */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
          >
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
              This Is Not Another Coaching Page
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              SaShaktii is different because we don't offer empty positivity, medical advice, or mindset mantras. We offer structured emotional healing — rooted in lived experience and real care.
            </motion.p>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto text-left"
          >
            {[
              { not: "Medical treatment alone", is: "Emotional healing alongside medicine" },
              { not: "Toxic positivity", is: "Honest, compassionate acknowledgment" },
              { not: "Generic life coaching", is: "Fertility-specific emotional support" },
              { not: "Pressure for outcomes", is: "Support for the journey itself" },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-5 rounded-xl bg-card border border-border/50 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300">
                <p className="text-sm text-muted-foreground line-through mb-1">Not: {item.not}</p>
                <p className="text-base font-medium text-primary">✓ {item.is}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 px-4 relative overflow-hidden" style={{ background: 'var(--gradient-card)' }}>
        <div className="absolute top-10 left-1/4 w-64 h-64 rounded-full bg-accent/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-48 h-48 rounded-full bg-secondary/6 blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
          >
            <motion.p variants={fadeInUp} className="text-lg italic text-primary mb-4">
              You don't have to be strong here.
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Heal the Woman First —{" "}
              <span className="text-primary italic">The Womb Follows</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
              Take the first step toward emotional safety. Whether it's a free resource, a conversation, or a deeper program — we're here when you're ready.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-base px-8 py-6 rounded-xl shadow-[var(--shadow-elevated)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
                <Link to="/emotional-mapping-call">
                  Book a Free Call
                  <Heart className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/5 text-base px-8 py-6 rounded-xl backdrop-blur-sm">
                <Link to="/free-resources">
                  Get the Free Toolkit
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
