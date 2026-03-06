import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Flower2, Shield, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const phases = [
  {
    num: "01",
    title: "Stabilize",
    icon: Shield,
    emotion: "Overwhelmed, anxious, in survival mode",
    purpose: "Create emotional safety. Calm the nervous system. Find solid ground.",
    pillars: ["Nervous system regulation", "Emotional safety practices", "Anxiety and fear acknowledgment", "Crisis stabilization tools"],
    transform: "From survival to safety",
  },
  {
    num: "02",
    title: "Strengthen",
    icon: Heart,
    emotion: "Fragile self-worth, self-blame, shame",
    purpose: "Rebuild identity. Release blame. Restore self-worth and inner voice.",
    pillars: ["Self-blame release (EFT-based)", "Identity reclaiming", "Grief processing", "Inner dialogue reframing"],
    transform: "From broken to whole",
  },
  {
    num: "03",
    title: "Align",
    icon: Sparkles,
    emotion: "Disconnected from body, partner, purpose",
    purpose: "Reconnect body trust, relationship bond, and emotional alignment.",
    pillars: ["Body trust rebuilding", "Relationship healing", "Partner communication tools", "Mind-body integration"],
    transform: "From disconnection to integration",
  },
  {
    num: "04",
    title: "Bloom",
    icon: Flower2,
    emotion: "Ready to hold hope with peace",
    purpose: "Live fully while trying. Hold space for possibility without pressure.",
    pillars: ["Hope without attachment", "Living beyond fertility identity", "Emotional resilience", "Future visioning with peace"],
    transform: "From waiting to living",
  },
];

const Framework = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">Our Method</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              The Inner Bloom™{" "}
              <span className="text-primary italic">Framework</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A structured, compassionate pathway that guides you from emotional overwhelm to inner steadiness — so you can navigate fertility with safety, not survival.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Phases */}
      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl space-y-8">
          {phases.map((phase, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 md:flex gap-10"
            >
              <div className="md:w-1/3 mb-6 md:mb-0">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 font-heading text-lg font-bold text-primary">
                    {phase.num}
                  </span>
                  <phase.icon className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Phase {phase.num}: {phase.title}</h3>
                <p className="text-sm italic text-secondary">{phase.transform}</p>
              </div>
              <div className="md:w-2/3">
                <p className="text-sm text-muted-foreground mb-2"><span className="font-medium text-foreground">You're feeling:</span> {phase.emotion}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{phase.purpose}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {phase.pillars.map((p, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-foreground/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Before / After */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-10">The Journey Through Inner Bloom</motion.h2>
            <motion.div variants={fadeInUp} className="md:flex gap-8">
              <div className="flex-1 p-8 rounded-2xl bg-background border border-border/50 mb-6 md:mb-0">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4">Before</h3>
                <ul className="space-y-3 text-sm text-muted-foreground text-left">
                  {["Constant anxiety and emotional overwhelm", "Self-blame and feeling broken", "Disconnection from body and partner", "Fear of hoping again", "Life on hold, identity lost"].map((t, i) => (
                    <li key={i} className="flex items-start gap-2"><span className="text-destructive mt-0.5">×</span>{t}</li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 p-8 rounded-2xl bg-primary/5 border border-primary/20">
                <h3 className="font-heading text-xl font-semibold text-foreground mb-4">After</h3>
                <ul className="space-y-3 text-sm text-foreground/80 text-left">
                  {["Emotional safety and nervous system calm", "Self-compassion and released blame", "Trust in body and renewed intimacy", "Hope held with peace, not pressure", "Living fully while trying to conceive"].map((t, i) => (
                    <li key={i} className="flex items-start gap-2"><span className="text-primary mt-0.5">✓</span>{t}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Ready to Begin Your Journey?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Start with a free toolkit, a webinar, or a personal conversation. We'll meet you wherever you are.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
                <Link to="/emotional-mapping-call">Book a Free Call <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary px-8 py-6 rounded-xl">
                <Link to="/work-with-me">View Programs</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Framework;
