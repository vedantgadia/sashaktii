import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShieldCheck, Sparkles, Brain, Hand, Infinity } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { fadeInUp, stagger } from "@/lib/animations";
import archanaCasual from "@/assets/archana-casual.jpg";
import archanaProfessional from "@/assets/archana-professional.jpg";
import archanaSeated from "@/assets/archana-seated.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero - Full visual impact */}
      <section className="relative pt-28 md:pt-36 pb-20 md:pb-32 px-4 overflow-hidden">
        {/* Organic background shapes */}
        <div className="absolute top-20 -right-32 w-96 h-96 rounded-[60%_40%_70%_30%/40%_50%_60%_40%] bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-[60%_40%_70%_30%/40%_50%_60%_40%] bg-secondary/5 blur-3xl" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p variants={fadeInUp} className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-5">
                Founder's Story
              </motion.p>
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-[1.1] mb-6">
                I Know This Pain —{" "}
                <span className="text-primary italic">Because I Lived It</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-base text-muted-foreground max-w-lg leading-relaxed mb-8">
                A journey from silent struggle to empowered healing. Archana Khemka's mission to heal the woman first, beyond the clinical charts and medical cycles.
              </motion.p>
              <motion.div variants={fadeInUp}>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
                  <a href="#my-story">Read My Story <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)] border border-border/30">
                <img src={archanaProfessional} alt="Archana Khemka" className="w-full h-full object-cover sepia-[.15] contrast-[0.95] brightness-105" />
              </div>
              {/* Floating signature card */}
              <div className="absolute -bottom-6 -left-6 md:-left-10 bg-card/80 backdrop-blur-xl border border-border/40 rounded-2xl p-5 shadow-[var(--shadow-soft)]">
                <p className="text-xs text-muted-foreground italic mb-1">Warmly,</p>
                <p className="text-xl font-heading font-bold text-foreground">Archana</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Narrative Story Section */}
      <section id="my-story" className="py-20 md:py-32 bg-card px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.p variants={fadeInUp} className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-4">
              The Heart Behind SaShaktii
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
              My Story
            </motion.h2>
          </motion.div>

          <div className="space-y-20 md:space-y-28">
            {/* Block 1 - Image left, text right */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div variants={fadeInUp} className="order-2 md:order-1">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] border border-accent/20">
                  <img src={archanaCasual} alt="Archana's journey" className="w-full h-full object-cover sepia-[.2] saturate-[0.85]" />
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="order-1 md:order-2 space-y-5">
                <p className="text-muted-foreground leading-relaxed">
                  My fertility journey lasted years. It involved multiple treatment cycles, failed attempts, physical exhaustion, financial strain, and a loneliness so deep that even the people closest to me couldn't reach it.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I remember lying in hospital gowns, scrolling through pregnancy announcements, and wondering if there was something fundamentally wrong with me. I remember smiling at family gatherings while crumbling inside. I remember the silent car rides home after negative results — when even my partner didn't know what to say.
                </p>
              </motion.div>
            </motion.div>

            {/* Blockquote */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto"
            >
              <blockquote className="relative bg-background/60 backdrop-blur-sm border border-secondary/15 rounded-2xl p-8 md:p-12 text-center">
                <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-6xl text-secondary/20 font-heading leading-none">"</span>
                <p className="text-lg md:text-xl font-heading italic text-foreground/90 leading-relaxed">
                  My fertility journey wasn't just about medical cycles; it was about rediscovering my own wholeness.
                </p>
              </blockquote>
            </motion.div>

            {/* Block 2 - Text left, image right */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
              <motion.div variants={fadeInUp} className="space-y-5">
                <p className="text-muted-foreground leading-relaxed">
                  The medical world gave me protocols. Injections. Timelines. Hope in the form of statistics. But no one — not once — asked me: <span className="italic text-primary font-medium">"How are you feeling through all of this?"</span>
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I realized something that changed everything: my body wasn't failing me. It was overwhelmed. Emotionally dysregulated. Running on anxiety, grief, and self-blame. My nervous system was in survival mode — and no amount of medical intervention could reach what needed emotional healing.
                </p>
                <p className="text-foreground font-semibold leading-relaxed">
                  That realization became SaShaktii.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-[var(--shadow-soft)] border border-accent/20">
                  <img src={archanaSeated} alt="Archana Khemka healing" className="w-full h-full object-cover sepia-[.2] saturate-[0.85]" />
                </div>
              </motion.div>
            </motion.div>

            {/* Closing paragraphs */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="max-w-3xl mx-auto space-y-5">
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I trained in EFT (Emotional Freedom Techniques), Ho'oponopono, and NLP-based tools. I combined clinical structure with lived wisdom. I built a framework that I wished someone had offered me — one that holds the woman, not just the treatment plan.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                I decided to stop being a "patient" and started becoming a woman again. I integrated ancient wisdom with modern psychological tools, and for the first time in years, I felt whole. Now, my life's work is to ensure no woman has to walk this path feeling broken, alone, or defined solely by her fertility status.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What I Believe - Elevated cards */}
      <section className="py-20 md:py-32 px-4 relative overflow-hidden">
        <div className="absolute top-40 right-0 w-64 h-64 rounded-[60%_40%_70%_30%/40%_50%_60%_40%] bg-accent/5 blur-3xl" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.p variants={fadeInUp} className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-4">
              The Foundation
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground">
              What I Believe
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-8 text-center hover:shadow-[var(--shadow-soft)] transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-3 text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Credentials - Guided by Science & Spirit */}
      <section className="py-20 md:py-32 bg-card px-4 relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.p variants={fadeInUp} className="text-xs font-medium text-secondary tracking-[0.25em] uppercase mb-4">
              Guided by Science & Spirit
            </motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-4">
              Training & Experience
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground max-w-2xl mx-auto">
              My approach combines evidence-based psychological frameworks with powerful somatic tools to create lasting transformation.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Brain, title: "NLP Practitioner", desc: "Neuro-Linguistic Programming for mindset shifts and cognitive reframing." },
              { icon: Hand, title: "EFT Specialist", desc: "Emotional Freedom Technique for releasing trauma stored in the nervous system." },
              { icon: Infinity, title: "Ho'oponopono Practitioner", desc: "Ancient Hawaiian practice for inner reconciliation and forgiveness." },
              { icon: Heart, title: "Lived Experience", desc: "Years of personal fertility journey including IVF — I walk this talk." },
              { icon: Sparkles, title: "Mother of Twins", desc: "A journey that transformed from pain into purpose and proof." },
              { icon: ShieldCheck, title: "Coaching Practice", desc: "Hundreds of hours supporting women and couples through transformation." },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="bg-background/80 backdrop-blur-sm border border-border/40 rounded-2xl p-6 text-center hover:shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA - Emotional closing */}
      <section className="py-24 md:py-36 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/[0.03] to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-secondary/5 blur-[100px]" />

        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              What I Want You to Know
            </motion.h2>

            <motion.div variants={fadeInUp} className="relative bg-card/50 backdrop-blur-sm border border-secondary/10 rounded-2xl p-8 md:p-12 mb-10">
              <span className="absolute -top-4 left-8 text-5xl text-secondary/20 font-heading leading-none">"</span>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                If you are reading this and feeling exhausted, if your heart feels heavy with the wait, I want you to take a deep breath.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4">
                You are more than your biological clock. You are more than a medical report. You are a powerful, divine woman who deserves to feel peace, regardless of where you are on your path.
              </p>
              <p className="text-base md:text-lg text-foreground font-medium leading-relaxed">
                I am here to walk beside you. Not as a distant expert, but as a sister who found the way out of the darkness and into the light.
              </p>
              <span className="absolute -bottom-4 right-8 text-5xl text-secondary/20 font-heading leading-none rotate-180">"</span>
            </motion.div>

            <motion.div variants={fadeInUp} className="space-y-3">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                <Link to="/emotional-mapping-call">Let's Connect Personally <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">No obligation • Just compassion</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
