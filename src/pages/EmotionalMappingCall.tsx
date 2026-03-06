import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Check, X, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const EmotionalMappingCall = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Your First Step</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Emotional Mapping{" "}
              <span className="text-primary italic">Call</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-4">
              A free, private, no-pressure conversation with Archana. Not a sales call — a support-led clarity session designed to help you feel seen, heard, and understood.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-sm italic text-primary/80 mb-8">
              You don't have to have everything figured out. Just show up as you are.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                <Calendar className="mr-2 h-4 w-4" />
                Book Your Free Call
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What happens */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground text-center mb-10">What Happens on the Call</motion.h2>
            <motion.div variants={fadeInUp} className="space-y-4 max-w-2xl mx-auto">
              {[
                "We listen — deeply and without judgment",
                "We map your emotional landscape together",
                "You gain clarity on what kind of support you actually need",
                "You leave feeling seen, validated, and less alone",
                "If there's a fit, we share relevant next steps — gently",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-background border border-border/50">
                  <Check className="h-4 w-4 text-primary mt-1 shrink-0" />
                  <p className="text-foreground/80 text-sm">{item}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* For / Not for */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:flex gap-8">
            <motion.div variants={fadeInUp} className="flex-1 p-8 rounded-2xl bg-primary/5 border border-primary/20 mb-6 md:mb-0">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-5">This Call Is For You If…</h3>
              <ul className="space-y-3">
                {[
                  "You feel emotionally overwhelmed during fertility",
                  "You want support but don't know where to start",
                  "You need someone who truly understands this pain",
                  "You want clarity without pressure",
                  "You're exploring whether SaShaktii is the right fit",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <Heart className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex-1 p-8 rounded-2xl bg-card border border-border/50">
              <h3 className="font-heading text-xl font-semibold text-foreground mb-5">This Call May Not Be For You If…</h3>
              <ul className="space-y-3">
                {[
                  "You're looking for medical fertility advice",
                  "You need crisis mental health support (please seek a licensed professional)",
                  "You're not open to emotional healing work",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <X className="h-4 w-4 text-muted-foreground/50 shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.p variants={fadeInUp} className="text-lg italic text-primary mb-3">No pressure. Just support.</motion.p>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              You Deserve to Be Heard
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              This 30-minute call is free, confidential, and yours. Book it when you're ready.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 py-6 rounded-xl text-base">
                <Calendar className="mr-2 h-4 w-4" />
                Book Your Free Call
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EmotionalMappingCall;
