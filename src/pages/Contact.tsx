import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">Get in Touch</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              We're Here When{" "}
              <span className="text-primary italic">You're Ready</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-xl mx-auto">
              Whether you have a question, want to explore support, or are interested in collaboration — we'd love to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl md:flex gap-12">
          {/* Form */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:w-3/5 mb-10 md:mb-0">
            <motion.form variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Name</label>
                <input type="text" placeholder="First and last name" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
                <input type="email" placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Inquiry Type</label>
                <select className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option>General Inquiry</option>
                  <option>Program / Support Question</option>
                  <option>Clinic / Partnership Inquiry</option>
                  <option>Speaking / Media</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Your Message</label>
                <textarea rows={5} placeholder="Share what's on your heart — we'll respond with care." className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 py-6 rounded-xl">
                Send Message
              </Button>
              <p className="text-xs text-muted-foreground text-center">We usually respond within 24–48 hours.</p>
            </motion.form>
          </motion.div>

          {/* Sidebar */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="md:w-2/5 space-y-6">
            <motion.div variants={fadeInUp} className="p-6 rounded-xl bg-primary/5 border border-primary/20">
              <Mail className="h-5 w-5 text-primary mb-3" />
              <h3 className="font-heading font-semibold text-foreground mb-1">Email</h3>
              <p className="text-sm text-muted-foreground">hello@sashaktii.com</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-6 rounded-xl bg-card border border-border/50">
              <MessageCircle className="h-5 w-5 text-secondary mb-3" />
              <h3 className="font-heading font-semibold text-foreground mb-1">Support</h3>
              <p className="text-sm text-muted-foreground">All our services are offered online — available worldwide.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="p-6 rounded-xl bg-card border border-border/50">
              <h3 className="font-heading font-semibold text-foreground mb-2">For Clinics & Partners</h3>
              <p className="text-sm text-muted-foreground mb-3">Interested in offering emotional support to your patients? Let's talk.</p>
              <Button asChild variant="outline" size="sm" className="border-primary/30 text-primary">
                <a href="/partnership">Learn About Partnerships</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
