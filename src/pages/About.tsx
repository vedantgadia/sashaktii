import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart, ShieldCheck, Sparkles, Brain, Hand, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { fadeInUp, stagger } from "@/lib/animations";
import archanaCasual from "@/assets/archana-casual.jpg";
import archanaProfessional from "@/assets/archana-professional.jpg";
import archanaSeated from "@/assets/archana-seated.jpg";
import archanaHero from "@/assets/archana-hero.jpg";
import frameworkAlign from "@/assets/framework-align.jpg";
import frameworkBloom from "@/assets/framework-bloom.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative pt-28 md:pt-36 pb-20 lg:pb-32 px-4 overflow-hidden">
        {/* Organic blobs */}
        <div
          className="absolute -top-10 -right-40 w-[500px] h-[500px] bg-secondary/8 blur-[100px] pointer-events-none"
          style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
        />
        <div
          className="absolute bottom-0 -left-32 w-[400px] h-[400px] bg-primary/6 blur-[100px] pointer-events-none"
          style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
        />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
            {/* Left – Copy */}
            <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-lg">
              <motion.p
                variants={fadeInUp}
                className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-5"
              >
                Founder's Story
              </motion.p>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-extrabold text-foreground leading-[1.1] mb-6"
              >
                I Know This Pain —{" "}
                <span className="text-primary italic">Because I Lived It</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-base text-muted-foreground leading-relaxed mb-10"
              >
                A journey from silent struggle to empowered healing. Archana
                Khemka's mission to heal the woman first, beyond the clinical
                charts and medical cycles.
              </motion.p>

              <motion.div variants={fadeInUp}>
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-full gap-2"
                >
                  <a href="#my-story">
                    Read My Story
                    <ChevronDown className="h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right – Image + Signature */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Background organic shape */}
              <div
                className="absolute -inset-6 bg-accent/10 blur-sm -z-10"
                style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
              />

              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-accent/20">
                <img
                  src={archanaProfessional}
                  alt="Archana Khemka"
                  className="w-full h-full object-cover"
                  style={{ filter: "sepia(0.15) contrast(0.95) brightness(1.05)" }}
                />
              </div>

              {/* Floating signature */}
              <div className="absolute -bottom-5 -left-4 md:-left-8 glass-card rounded-2xl px-6 py-4 shadow-[var(--shadow-soft)]">
                <p className="text-xs text-muted-foreground italic">Warmly,</p>
                <p className="text-xl font-heading font-bold text-foreground">Archana</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ NARRATIVE STORY ═══════════════ */}
      <section
        id="my-story"
        className="relative py-20 lg:py-32 px-4 overflow-hidden"
        style={{ background: "var(--gradient-card)" }}
      >
        {/* Top divider line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-5xl relative z-10">
          {/* Section header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-4"
            >
              The Heart Behind SaShaktii
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            >
              My Story
            </motion.h2>
          </motion.div>

          <div className="space-y-24 lg:space-y-32">
            {/* ── Block 1: Image left, text right ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <motion.div variants={fadeInUp} className="order-2 md:order-1">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-accent/20">
                  <img
                    src={archanaCasual}
                    alt="Archana's journey"
                    className="w-full h-full object-cover"
                    style={{ filter: "sepia(0.3) contrast(0.9) brightness(1.05)" }}
                  />
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="order-1 md:order-2 space-y-5">
                <p className="text-muted-foreground leading-relaxed">
                  My fertility journey lasted years. It involved multiple
                  treatment cycles, failed attempts, physical exhaustion,
                  financial strain, and a loneliness so deep that even the people
                  closest to me couldn't reach it.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I remember lying in hospital gowns, scrolling through pregnancy
                  announcements, and wondering if there was something
                  fundamentally wrong with me. I remember smiling at family
                  gatherings while crumbling inside. I remember the silent car
                  rides home after negative results — when even my partner didn't
                  know what to say.
                </p>
              </motion.div>
            </motion.div>

            {/* ── Blockquote ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto"
            >
              <blockquote className="relative glass-card rounded-2xl px-8 py-10 md:px-14 md:py-14 text-center">
                <span className="absolute -top-6 left-8 text-7xl text-secondary/15 font-heading leading-none select-none">
                  "
                </span>
                <p className="text-lg md:text-xl lg:text-2xl font-heading italic text-foreground leading-relaxed">
                  My fertility journey wasn't just about medical cycles; it was
                  about rediscovering my own wholeness.
                </p>
                <span className="absolute -bottom-6 right-8 text-7xl text-secondary/15 font-heading leading-none select-none rotate-180">
                  "
                </span>
              </blockquote>
            </motion.div>

            {/* ── Block 2: Text left, image right ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <motion.div variants={fadeInUp} className="space-y-5">
                <p className="text-muted-foreground leading-relaxed">
                  The medical world gave me protocols. Injections. Timelines.
                  Hope in the form of statistics. But no one — not once — asked
                  me:{" "}
                  <span className="italic text-primary font-medium">
                    "How are you feeling through all of this?"
                  </span>
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I realized something that changed everything: my body wasn't
                  failing me. It was overwhelmed. Emotionally dysregulated.
                  Running on anxiety, grief, and self-blame. My nervous system
                  was in survival mode — and no amount of medical intervention
                  could reach what needed emotional healing.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-accent/20">
                  <img
                    src={archanaSeated}
                    alt="Archana healing"
                    className="w-full h-full object-cover"
                    style={{ filter: "sepia(0.3) contrast(0.9) brightness(1.05)" }}
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* ── Closing paragraphs ── */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="max-w-3xl mx-auto space-y-5"
            >
              <motion.p variants={fadeInUp} className="text-foreground font-semibold leading-relaxed text-lg">
                SaShaktii was born from this realization.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I trained in EFT (Emotional Freedom Techniques), Ho'oponopono,
                and NLP-based tools. I combined clinical structure with lived
                wisdom. I built a framework that I wished someone had offered me —
                one that holds the woman, not just the treatment plan.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I decided to stop being a "patient" and started becoming a woman
                again. I integrated ancient wisdom with modern psychological
                tools, and for the first time in years, I felt whole. Now, my
                life's work is to ensure no woman has to walk this path feeling
                broken, alone, or defined solely by her fertility status.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SESSION ESSENTIALS STRIP ═══════════════ */}
      <section className="relative py-0 lg:py-0 overflow-hidden">
        <div className="grid grid-cols-2 h-64 md:h-80">
          <div className="relative overflow-hidden">
            <img
              src={frameworkAlign}
              alt="Session essentials"
              className="w-full h-full object-cover"
              style={{ filter: "sepia(0.2) saturate(0.8)" }}
            />
            <div className="absolute inset-0 bg-foreground/50 flex flex-col items-center justify-center text-center px-4">
              <p className="text-xs tracking-[0.3em] uppercase text-primary-foreground/70 font-medium mb-2">
                Session Essentials
              </p>
              <p className="text-xl md:text-2xl font-heading font-bold text-primary-foreground">
                Where healing begins
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden">
            <img
              src={frameworkBloom}
              alt="Healing begins"
              className="w-full h-full object-cover"
              style={{ filter: "sepia(0.2) saturate(0.8)" }}
            />
            <div className="absolute inset-0 bg-foreground/50" />
          </div>
        </div>
      </section>

      {/* ═══════════════ WHAT I BELIEVE ═══════════════ */}
      <section className="relative py-20 lg:py-32 px-4 overflow-hidden">
        <div
          className="absolute top-20 -right-20 w-72 h-72 bg-accent/8 blur-[80px] pointer-events-none"
          style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
        />

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-4"
            >
              The Foundation
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground"
            >
              What I Believe
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Fertility is not just medical",
                desc: "Your body is an ecosystem where mind, heart, and spirit are inextricably linked to your physical health.",
              },
              {
                icon: Heart,
                title: "You are not broken",
                desc: "A diagnosis is a data point, not a destiny. You are complete and worthy exactly as you are right now.",
              },
              {
                icon: Sparkles,
                title: "Heal the woman first",
                desc: "When the woman is nourished and emotionally regulated, she creates the optimal environment for life.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-card rounded-2xl p-8 md:p-10 text-center group hover:shadow-[var(--shadow-soft)] transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/15 transition-colors">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ TRAINING & EXPERIENCE ═══════════════ */}
      <section
        className="relative py-20 lg:py-32 px-4"
        style={{ background: "var(--gradient-card)" }}
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-4"
            >
              Guided by Science & Spirit
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4"
            >
              Training & Experience
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              My approach combines evidence-based psychological frameworks with
              powerful somatic tools to create lasting transformation.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: Brain,
                title: "NLP Practitioner",
                desc: "Neuro-Linguistic Programming for mindset shifts and cognitive reframing.",
              },
              {
                icon: Hand,
                title: "EFT Specialist",
                desc: "Emotional Freedom Technique for releasing trauma stored in the nervous system.",
              },
              {
                icon: Infinity,
                title: "Ho'oponopono Practitioner",
                desc: "Ancient Hawaiian practice for inner reconciliation and forgiveness.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-card rounded-2xl p-8 md:p-10 text-center group hover:shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/15 transition-colors">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ CTA — WHAT I WANT YOU TO KNOW ═══════════════ */}
      <section className="relative py-24 lg:py-36 px-4 overflow-hidden">
        {/* Soft radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="container mx-auto max-w-3xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-10"
            >
              What I Want You to Know
            </motion.h2>

            {/* Quote card */}
            <motion.div
              variants={fadeInUp}
              className="relative glass-card rounded-2xl px-8 py-10 md:px-14 md:py-14 mb-12 text-left"
            >
              <span className="absolute -top-5 left-8 text-7xl text-secondary/15 font-heading leading-none select-none">
                "
              </span>

              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                If you are reading this and feeling exhausted, if your heart
                feels heavy with the wait, I want you to take a deep breath.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
                You are more than your biological clock. You are more than a
                medical report. You are a powerful, divine woman who deserves to
                feel peace, regardless of where you are on your path.
              </p>
              <p className="text-base md:text-lg text-foreground font-medium leading-relaxed">
                I am here to walk beside you. Not as a distant expert, but as a
                sister who found the way out of the darkness and into the light.
              </p>

              <span className="absolute -bottom-5 right-8 text-7xl text-secondary/15 font-heading leading-none select-none rotate-180">
                "
              </span>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-full text-base"
              >
                <Link to="/emotional-mapping-call">
                  Let's Connect Personally
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase">
                No obligation • Just compassion
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
