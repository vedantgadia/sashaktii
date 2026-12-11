import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Heart, ShieldCheck, Sparkles, Brain, Hand, Infinity as InfinityIcon, Award } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { fadeInUp, stagger } from "@/lib/animations";
import archanaCasual from "@/assets/archana-casual.jpg";
import archanaProfessional from "@/assets/archana-professional.jpg";
import certificateNlp from "@/assets/certificate-nlp.png";
import archanaSeated from "@/assets/archana-seated.jpg";
import archanaHero from "@/assets/archana-hero.jpg";
import storyHealingEssentials from "@/assets/story-healing-essentials.jpg";
import storyLotusAbstract from "@/assets/story-lotus-abstract.jpg";
import storyHealingPath from "@/assets/story-healing-path.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative pt-28 md:pt-36 pb-20 lg:pb-32 px-4 overflow-hidden">
        {/* Lotus watermark */}
        <div className="absolute bottom-0 left-0 opacity-[0.04] pointer-events-none transform -translate-x-1/4 translate-y-1/4">
          <LotusWatermark className="w-[500px] h-[500px]" />
        </div>
        {/* Soft pink gradient blob behind image */}
        <div
          className="absolute top-0 right-0 w-[60%] h-full bg-secondary/[0.06] pointer-events-none"
          style={{ borderRadius: "0 0 0 40%" }}
        />
        <div
          className="absolute -top-20 -right-40 w-[500px] h-[500px] bg-secondary/[0.08] blur-[100px] pointer-events-none"
          style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
        />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left - Copy */}
            <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-lg">
              <motion.p
                variants={fadeInUp}
                className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-5"
              >
                A Founder's Story
              </motion.p>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-extrabold text-foreground leading-[1.1] mb-6"
              >
                I Know This Pain.{" "}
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

            {/* Right - Image + Signature */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              {/* Organic blob behind */}
              <div
                className="absolute -inset-8 bg-accent/[0.12] -z-10"
                style={{ borderRadius: "60% 40% 70% 30% / 40% 50% 60% 40%" }}
              />

              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-accent/20">
                <img
                  src={archanaHero}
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
        className="relative py-20 lg:py-32 px-4 bg-card scroll-mt-24"
      >
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-6xl relative z-10">
          {/* Centered heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4"
            >
              The Heart Behind SaShaktii
            </motion.h2>
            <motion.div variants={fadeInUp} className="w-24 h-0.5 bg-secondary/30 mx-auto" />
          </motion.div>

          {/* Two-column: narrative left, decorative images right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left column - narrative */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
              className="lg:col-span-7 space-y-12"
            >
              {/* Drop-cap opening */}
              <motion.div variants={fadeInUp}>
                <p className="text-lg text-muted-foreground leading-relaxed first-letter:text-6xl first-letter:font-heading first-letter:text-secondary first-letter:mr-3 first-letter:float-left first-letter:mt-2">
                  For years, I walked the sterile corridors of fertility clinics. I
                  knew the weight of hope held in a syringe and the crushing silence
                  of another failed cycle. My identity had become a series of
                  appointments, hormones, and the singular, painful question:{" "}
                  <span className="italic text-secondary font-medium">Why not me?</span>
                </p>
              </motion.div>

              {/* Blockquote + small image */}
              <motion.div variants={fadeInUp} className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1 italic font-heading text-xl md:text-2xl text-foreground/80 border-l-4 border-secondary pl-8">
                  "My fertility journey wasn't just about medical cycles; it was
                  about rediscovering my own wholeness."
                </div>
                <div className="w-full md:w-1/2">
                  <img
                    src={storyLotusAbstract}
                    alt="Lotus blooming, symbol of renewal and wholeness"
                    className="rounded-2xl shadow-sm border border-accent/20 w-full"
                  />
                </div>
              </motion.div>

              {/* Continuation */}
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
                After numerous treatments and the profound emotional toll of
                infertility, I reached a breaking point. But in that breakdown, I
                found an opening. I realized that the medical aspect is only one
                piece of the puzzle. The woman, her spirit, her emotions, her
                nervous system, was being left behind in the pursuit of a result.
              </motion.p>

              {/* Highlighted callout */}
              <motion.div
                variants={fadeInUp}
                className="bg-accent/[0.07] p-8 rounded-3xl border border-accent/10 italic text-foreground font-medium leading-relaxed"
              >
                SaShaktii was born from this realization. I saw a desperate need to
                provide emotional safety and holistic care for women navigating
                their own paths to motherhood.
              </motion.div>

              {/* Final paragraph */}
              <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
                I decided to stop being a "patient" and started becoming a woman
                again. I integrated ancient wisdom with modern psychological tools,
                and for the first time in years, I felt whole. Now, my life's work
                is to ensure no woman has to walk this path feeling broken, alone,
                or defined solely by her fertility status.
              </motion.p>
            </motion.div>

            {/* Right column - decorative images (sticky) */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="sticky top-28 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative"
                >
                  <div className="rounded-2xl overflow-hidden shadow-sm border border-accent/20">
                    <img
                      src={storyHealingEssentials}
                      alt="A joyous woman standing in golden sunlight among blooming flowers, embodying healing and inner peace"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 italic">Sacred Nourishment</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="relative"
                >
                  <div className="rounded-2xl overflow-hidden shadow-sm border border-accent/20">
                    <img
                      src={storyHealingPath}
                      alt="Tree of life with nesting birds, symbolizing fertility and growth"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 italic">Where Healing Begins</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ WHAT I BELIEVE ═══════════════ */}
      <section className="relative py-20 lg:py-32 px-4 overflow-hidden">
        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="mb-14"
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs tracking-[0.3em] uppercase text-secondary font-medium mb-4"
            >
              The Foundation
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground italic"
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
                color: "bg-secondary/10 text-secondary",
                title: "Fertility is not just medical",
                desc: "Your body is an ecosystem where mind, heart, and spirit are inextricably linked to your physical health.",
              },
              {
                icon: Heart,
                color: "bg-secondary/10 text-secondary",
                title: "You are not broken",
                desc: "A diagnosis is a data point, not a destiny. You are complete and worthy exactly as you are right now.",
              },
              {
                icon: Sparkles,
                color: "bg-secondary/10 text-secondary",
                title: "Heal the woman first",
                desc: "Before the next report, the next cycle, the next decision, there is you. Your mind and your heart deserve care too.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="glass-card rounded-2xl p-8 text-center group hover:shadow-[var(--shadow-soft)] transition-all duration-500 border-t-2 border-t-secondary/20"
              >
                <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center mx-auto mb-5`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-base mb-3">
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

      {/* ═══════════════ GUIDED BY SCIENCE & SPIRIT ═══════════════ */}
      <section className="relative py-20 lg:py-32 px-4 bg-card">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            {/* Left - Content */}
            <motion.div variants={fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground italic mb-4">
                Guided by Science & Spirit
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-10">
                My approach combines mindset coaching with gentle body-based
                practices, so you can feel calmer and clearer in yourself.
              </p>

              <div className="space-y-8">
                {[
                  {
                    icon: Award,
                    color: "bg-primary/15 text-primary",
                    title: "ICF MCC Trained Coach",
                    desc: "Professional coach training, used to help you find your own answers rather than being told what to do.",
                  },
                  {
                    icon: Brain,
                    color: "bg-primary/15 text-primary",
                    title: "NLP Master Practitioner",
                    desc: "Neuro-Linguistic Programming for mindset shifts and cognitive reframing.",
                  },
                  {
                    icon: Hand,
                    color: "bg-secondary/15 text-secondary",
                    title: "EFT",
                    desc: "Emotional Freedom Technique for releasing trauma stored in the nervous system.",
                  },
                  {
                    icon: InfinityIcon,
                    color: "bg-accent/20 text-accent-foreground",
                    title: "Ho'oponopono",
                    desc: "Ancient Hawaiian practice for inner reconciliation and forgiveness.",
                  },
                  {
                    icon: Heart,
                    color: "bg-secondary/15 text-secondary",
                    title: "Heal Your Life",
                    desc: "Louise Hay's approach to self-love, affirmations and letting go of old beliefs.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full ${item.color} flex items-center justify-center shrink-0 mt-0.5`}>
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right - Image */}
            <motion.div variants={fadeInUp} className="relative">
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border-2 border-accent/25 bg-card p-3 flex items-center justify-center">
                <img
                  src={certificateNlp}
                  alt="Licensed Master Practitioner of Neuro-Linguistic Programming Certificate"
                  className="w-full h-auto object-contain drop-shadow-lg"
                  style={{ filter: "contrast(1.12) brightness(1.04) saturate(1.15)" }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3 italic text-center">Licensed Master Practitioner of NLP, Richard Bandler</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ CTA, WHAT I WANT YOU TO KNOW ═══════════════ */}
      <section className="relative py-24 lg:py-36 px-4 overflow-hidden">
        {/* Soft radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/[0.04] blur-[100px] pointer-events-none" />

        <div className="container mx-auto max-w-3xl relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="relative bg-card rounded-3xl border border-border/60 shadow-[var(--shadow-soft)] px-8 py-14 md:px-14 md:py-20 overflow-hidden"
          >
            {/* Top gradient accent bar */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary via-secondary to-accent" />

            {/* Decorative quote marks */}
            <span className="absolute top-10 left-8 md:left-12 text-5xl font-heading text-secondary/30 leading-none select-none">"</span>
            <span className="absolute bottom-16 right-8 md:right-12 text-5xl font-heading text-secondary/30 leading-none select-none">"</span>

            <motion.h2
              variants={fadeInUp}
              className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-12 text-center"
            >
              What I Want You To Know
            </motion.h2>

            {/* Italic paragraphs */}
            <motion.div variants={fadeInUp} className="space-y-5 mb-14 max-w-2xl mx-auto text-center">
              <p className="text-lg md:text-xl font-heading font-medium italic text-foreground/80 leading-[1.8]">
                If you are reading this and feeling exhausted, if your heart
                feels heavy with the wait, I want you to take a deep breath.
              </p>
              <p className="text-lg md:text-xl font-heading font-medium italic text-foreground/80 leading-[1.8]">
                You are more than your biological clock. You are more than a
                medical report. You are a powerful, divine woman who deserves to
                feel peace, regardless of where you are on your path.
              </p>
              <p className="text-lg md:text-xl font-heading font-medium italic text-foreground/80 leading-[1.8]">
                I am here to walk beside you. Not as a distant expert, but as a
                sister who found the way out of the darkness and into the light.
              </p>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-4 text-center">
              <Button
                asChild
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-10 py-6 rounded-full text-base"
              >
                <Link to="/positive-cycle-plan">
                  Book The Positive Cycle Plan
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground tracking-[0.2em] uppercase">
                A private 60-minute online session · ₹2,499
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
