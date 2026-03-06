import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Handshake, Users, Building2, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Partnership = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">For Clinics & Collaborators</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              Let's Bridge Medicine{" "}
              <span className="text-primary italic">and Emotion</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              SaShaktii partners with fertility clinics, gynecologists, and wellness professionals to bring structured emotional support to patients navigating treatment.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Why Emotional Support Matters</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: "Better Patient Experience", desc: "Emotionally supported patients feel safer, more compliant, and more resilient through treatment cycles." },
              { icon: Users, title: "Stronger Relationships", desc: "Couples who receive emotional support navigate treatment with less conflict and more connection." },
              { icon: Stethoscope, title: "Complementary Care", desc: "We don't compete with medical care — we complement it. Emotional healing alongside medical treatment." },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-8 rounded-2xl bg-background border border-border/50 text-center">
                <item.icon className="h-7 w-7 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
            <motion.h2 variants={fadeInUp} className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Partnership Formats</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { icon: Building2, title: "Clinic Integration", desc: "Offer SaShaktii emotional support as part of your patient care package. Workshops, resources, or referral pathways." },
              { icon: Handshake, title: "Referral Partnership", desc: "Refer patients who need emotional support during treatment. We'll care for them with the same compassion you do." },
              { icon: Users, title: "Workshops & Talks", desc: "Archana offers workshops for clinic staff or patient groups on emotional safety, partner support, and nervous system care." },
              { icon: Heart, title: "Custom Collaboration", desc: "Have something else in mind? Let's talk. We're open to creative partnerships that serve women and couples." },
            ].map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
                <item.icon className="h-6 w-6 text-primary shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Let's Collaborate</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
            If you're a clinic, practitioner, or organization that believes emotional care belongs in the fertility journey — we'd love to connect.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
            <Link to="/contact">Start a Conversation <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partnership;
