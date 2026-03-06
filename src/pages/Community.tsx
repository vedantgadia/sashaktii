import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Shield, Users, Flower2, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Community = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">SaShaktii Inner Bloom</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight mb-6">
              A Community Where You{" "}
              <span className="text-primary italic">Belong</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Healing doesn't happen in isolation. The SaShaktii Inner Bloom community is a private, compassionate space where women and couples feel safe to be real, grieve, grow, and bloom — together.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Our Community Values</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Shield, title: "Emotional Safety", desc: "Every member is treated with dignity. No judgment, no comparison, no unsolicited advice." },
              { icon: Lock, title: "Privacy & Confidentiality", desc: "What's shared here stays here. We protect every story and every voice." },
              { icon: Heart, title: "Compassion Over Fixing", desc: "We don't try to fix each other. We hold space, listen, and support with love." },
              { icon: Users, title: "No Comparison", desc: "Everyone's journey is different. We celebrate all paths without hierarchy." },
              { icon: Flower2, title: "Growth at Your Own Pace", desc: "There is no timeline. You bloom when you're ready — and we'll be here." },
              { icon: Heart, title: "Feminine Strength", desc: "We honor the feminine — soft and strong, vulnerable and resilient, tender and fierce." },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-6 rounded-xl bg-background border border-border/50 text-center">
                <item.icon className="h-6 w-6 text-primary mx-auto mb-3" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What members experience */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground">What Members Experience</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "A safe space to be honest about how you're really feeling",
              "Connection with women who truly understand this journey",
              "Regular healing circles and group support sessions",
              "Access to resources, tools, and emotional care practices",
              "Partner-inclusive events and relationship support",
              "The feeling of belonging — of not being alone in this",
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex items-start gap-3 p-5 rounded-xl bg-card border border-border/50">
                <Heart className="h-4 w-4 text-primary mt-1 shrink-0" />
                <p className="text-foreground/80 text-sm leading-relaxed">{item}</p>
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
              You Don't Have to Walk This Alone
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
              Start with the free toolkit, join the webinar, or explore our programs. The community is waiting to welcome you.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
                <Link to="/free-resources">Start with Free Support <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary px-8 py-6 rounded-xl">
                <Link to="/work-with-me">Explore Programs</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Community;
