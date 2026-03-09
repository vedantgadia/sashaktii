import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Heart, Shield, Users, Flower2, Lock, CheckCircle2, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import communityHero from "@/assets/community-hero.jpg";
import communityMeditation from "@/assets/community-meditation.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const AnimatedSection = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref} className={className}>
      {isInView ? children : <div style={{ opacity: 0 }}>{children}</div>}
    </div>
  );
};

const valuesData = [
  { icon: Shield, title: "Emotional Safety", desc: "A non-judgmental space designed specifically for your heart and mind to exhale.", iconColor: "text-secondary" },
  { icon: Lock, title: "Privacy & Confidentiality", desc: "Your journey stays within our sanctuary. We honor the sacred trust of every member.", iconColor: "text-primary" },
  { icon: HeartHandshake, title: "Compassion Over Fixing", desc: "Listening to understand, not just to solve. We hold space for the messy and the raw.", iconColor: "text-secondary" },
  { icon: Users, title: "No Comparison", desc: "Honoring every unique path to healing. Your journey is valid, exactly as it is today.", iconColor: "text-primary" },
  { icon: Flower2, title: "Growth at Your Own Pace", desc: "No rush, just steady blooming. We celebrate small shifts as much as big breakthroughs.", iconColor: "text-secondary" },
  { icon: Heart, title: "Feminine Strength", desc: "The power of softness and resilience. Rediscovering the innate wisdom of your intuition.", iconColor: "text-primary" },
];

const experienceData = [
  { title: "Safe Space", desc: "Dedicated to emotional venting" },
  { title: "Deep Connection", desc: "Meet others on similar paths" },
  { title: "Healing Circles", desc: "Regular community gatherings" },
  { title: "Expert Resources", desc: "Guided tools and toolkits" },
  { title: "Partner Inclusive", desc: "Events for your support system" },
  { title: "True Belonging", desc: "A place where you're seen" },
];

const Community = () => {
  const valuesRef = useRef(null);
  const valuesInView = useInView(valuesRef, { once: true, margin: "-80px" });
  const experienceRef = useRef(null);
  const experienceInView = useInView(experienceRef, { once: true, margin: "-80px" });
  const ctaRef = useRef(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero — split layout */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">
                A Safe Sanctuary
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
                A Community Where{" "}
                <span className="text-primary italic">You Belong</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg text-muted-foreground max-w-lg leading-relaxed mb-8">
                Healing doesn't happen in isolation. Step into a safe sanctuary where modern medicine meets the depth of human emotion.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="flex flex-col sm:flex-row items-start gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-full">
                  <Link to="/free-resources">Explore the Toolkit <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary px-8 py-6 rounded-full">
                  <Link to="/contact">Explore Programs</Link>
                </Button>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <img
                src={communityHero}
                alt="Women gathering in a supportive community circle"
                className="w-full rounded-2xl shadow-lg object-cover aspect-square"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Values — dark background */}
      <section className="py-16 md:py-24 px-4 bg-foreground" ref={valuesRef}>
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <motion.h2
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              custom={0}
              variants={fadeInUp}
              className="text-3xl md:text-4xl font-heading font-bold text-background mb-4"
            >
              Our Community Values
            </motion.h2>
            <motion.div
              initial="hidden"
              animate={valuesInView ? "visible" : "hidden"}
              custom={1}
              variants={fadeInUp}
              className="w-12 h-1 bg-secondary mx-auto rounded-full"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {valuesData.map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                animate={valuesInView ? "visible" : "hidden"}
                custom={i + 2}
                variants={fadeInUp}
                className="p-6 rounded-xl border border-dashed border-background/20"
              >
                <div className={`w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center mb-4 ${item.iconColor}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-bold text-background mb-2">{item.title}</h3>
                <p className="text-sm text-background/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What Members Experience */}
      <section className="py-16 md:py-24 px-4 bg-card" ref={experienceRef}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
              {experienceData.map((item, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  animate={experienceInView ? "visible" : "hidden"}
                  custom={i}
                  variants={fadeInUp}
                  className="flex items-start gap-3 py-5 border-b border-border/50"
                >
                  <CheckCircle2 className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-heading font-bold text-foreground text-sm">{item.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right content */}
            <div>
              <motion.h2
                initial="hidden"
                animate={experienceInView ? "visible" : "hidden"}
                custom={0}
                variants={fadeInUp}
                className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
              >
                What Members Experience
              </motion.h2>
              <motion.p
                initial="hidden"
                animate={experienceInView ? "visible" : "hidden"}
                custom={1}
                variants={fadeInUp}
                className="text-muted-foreground italic text-lg leading-relaxed mb-8"
              >
                "In this circle, I finally felt like my story mattered. I wasn't just a patient; I was a woman surrounded by sisters."
              </motion.p>
              <motion.img
                initial="hidden"
                animate={experienceInView ? "visible" : "hidden"}
                custom={2}
                variants={fadeInUp}
                src={communityMeditation}
                alt="Woman meditating in peaceful sunlight"
                className="w-full rounded-2xl shadow-lg object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary/5 px-4" ref={ctaRef}>
        <div className="container mx-auto max-w-3xl text-center">
          <motion.h2
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
            custom={0}
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4"
          >
            You Don't Have to Walk This Alone
          </motion.h2>
          <motion.p
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
            custom={1}
            variants={fadeInUp}
            className="text-muted-foreground text-lg max-w-xl mx-auto mb-8"
          >
            Start with the free toolkit, join the webinar, or explore our programs. The community is waiting to welcome you.
          </motion.p>
          <motion.div
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
            custom={2}
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
              <Link to="/free-resources">Explore the Toolkit <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary px-8 py-6 rounded-xl">
              <Link to="/contact">Explore Programs</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;
