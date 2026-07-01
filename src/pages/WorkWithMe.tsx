import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Heart, Star, Crown, Gem } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import { fadeInUp, stagger } from "@/lib/animations";

const offers = [
  {
    tier: "Free",
    name: "Inner Calm Fertility Toolkit",
    who: "Women feeling overwhelmed and looking for immediate emotional relief",
    features: ["Anxiety reset guided audio", "Two-week wait survival guide", "Self-blame release worksheet", "Partner support guide", "Emotional mapping quiz"],
    cta: "Download Free",
    path: "/free-resources",
    icon: Heart,
    highlight: false,
  },
  {
    tier: "Starter",
    name: "Inner Bloom Starter",
    who: "Women ready for structured self-paced emotional support",
    features: ["Guided emotional recovery workbooks", "Nervous system regulation tools", "Self-paced journaling prompts", "Instant download, lifetime access", "From ₹499 each"],
    cta: "Browse Programs",
    path: "/free-resources",
    icon: Star,
    highlight: false,
  },
  {
    tier: "Silver",
    name: "Silver Membership",
    who: "Women wanting group support and deeper healing alongside treatment",
    features: ["All Starter content", "Monthly group healing circles", "Live Q&A sessions with Archana", "Partner support resources", "Guided EFT sessions"],
    cta: "Learn More",
    path: "/contact",
    icon: Star,
    highlight: true,
  },
  {
    tier: "Gold",
    name: "Gold Membership",
    who: "Women, men and couples needing intensive personal support",
    features: ["All Silver benefits", "1:1 sessions with Archana", "Personalized healing plan", "Couple support sessions", "Priority access & support"],
    cta: "Learn More",
    path: "/contact",
    icon: Crown,
    highlight: false,
  },
  {
    tier: "Diamond",
    name: "Diamond Certification",
    who: "Coaches and practitioners who want to bring this work to their clients",
    features: ["Full framework training", "Certification as Inner Bloom practitioner", "Business support", "Mentorship from Archana", "Community of practitioners"],
    cta: "Express Interest",
    path: "/contact",
    icon: Gem,
    highlight: false,
  },
];

const WorkWithMe = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 opacity-[0.04] pointer-events-none transform -translate-x-1/3 -translate-y-1/4">
          <LotusWatermark className="w-[500px] h-[500px]" />
        </div>
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Work With Me</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              Find the Support That{" "}
              <span className="text-secondary italic">Meets You Where You Are</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Whether you need a gentle starting point or deep, personal guidance, there's a path here for you. No pressure. Just options.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Which path */}
      <section className="py-4 md:py-8 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="bg-card rounded-2xl border border-border/50 p-8 md:p-12 text-center">
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Which Path Is Right for You?
            </motion.h2>
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 text-left">
              <div className="p-5 rounded-xl bg-accent/20">
                <p className="font-heading font-semibold text-foreground mb-2">I'm just starting to explore</p>
                <p className="text-base text-muted-foreground">→ Download the free toolkit or join the webinar</p>
              </div>
              <div className="p-5 rounded-xl bg-secondary/10">
                <p className="font-heading font-semibold text-foreground mb-2">I need structured support</p>
                <p className="text-base text-muted-foreground">→ Start with Inner Bloom Starter or Silver Membership</p>
              </div>
              <div className="p-5 rounded-xl bg-primary/10">
                <p className="font-heading font-semibold text-foreground mb-2">I need deep, personal guidance</p>
                <p className="text-base text-muted-foreground">→ Book an Emotional Mapping Call to explore Gold</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Offers */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offers.map((offer, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className={`rounded-2xl border p-7 flex flex-col ${
                  offer.highlight
                    ? "border-primary bg-primary/5 ring-1 ring-primary/20"
                    : "border-border/50 bg-card"
                }`}
              >
                {offer.highlight && (
                  <span className="text-xs font-medium text-primary bg-primary/10 self-start px-3 py-1 rounded-full mb-4">Most Popular</span>
                )}
                <div className="flex items-center gap-2 mb-2">
                  <offer.icon className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{offer.tier}</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{offer.name}</h3>
                <p className="text-base text-muted-foreground mb-5 leading-relaxed">{offer.who}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {offer.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-base text-foreground/80">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={offer.highlight ? "bg-primary hover:bg-primary/90" : "bg-primary/80 hover:bg-primary/90"} >
                  <Link to={offer.path}>
                    {offer.cta} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
              Not Sure Where to Start?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Book a free, no-pressure Emotional Mapping Call. We'll listen, understand, and help you find the right path.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
                <Link to="/emotional-mapping-call">Book a Free Call <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WorkWithMe;
