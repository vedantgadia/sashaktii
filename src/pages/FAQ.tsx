import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const faqs = [
  { q: "Is SaShaktii medical support?", a: "No. SaShaktii provides emotional healing support alongside your medical care. We do not offer medical advice, diagnosis, or treatment. We complement your fertility treatment with structured emotional support." },
  { q: "Can this help if I am doing IVF?", a: "Absolutely. Many of the women we support are going through IVF or IUI. Our work helps you manage the emotional weight of treatment — the anxiety, the waiting, the grief, the relationship strain — so you can feel steadier throughout." },
  { q: "Is this only for women?", a: "While our primary focus is supporting women, our programs also welcome couples. Fertility affects both partners, and we offer specific tools and resources for partner support and relationship healing." },
  { q: "Will this guarantee pregnancy?", a: "No. We do not promise or guarantee pregnancy outcomes. SaShaktii focuses on emotional healing — reducing anxiety, rebuilding self-worth, restoring body trust, and strengthening relationships during the fertility journey." },
  { q: "What if I feel emotionally broken?", a: "You are not broken. Feeling overwhelmed, exhausted, and disconnected during fertility struggles is deeply normal. Our work is designed to meet you exactly where you are — with compassion, not judgment." },
  { q: "What if I've had a miscarriage or failed cycles?", a: "We hold space for grief, loss, and disappointment. Our framework includes specific support for processing miscarriage, failed cycles, and the complex emotions that come with them." },
  { q: "What if my partner is not emotionally expressive?", a: "That's very common. We provide partner-specific resources and communication tools that help partners show up supportively — even when they don't have the words." },
  { q: "Which offer should I start with?", a: "If you're unsure, start with the free Inner Calm Fertility Toolkit or book an Emotional Mapping Call. Both are free, no-pressure ways to experience our support and find clarity on what you need." },
  { q: "What happens in the Emotional Mapping Call?", a: "It's a free 30-minute call with Archana. We listen, map your emotional landscape, and help you understand what kind of support would serve you best. It is not a sales call — it's a support-led conversation." },
  { q: "Is this spiritual or therapeutic?", a: "SaShaktii draws from evidence-based emotional healing modalities (EFT, NLP principles, nervous system regulation) and some gentle spiritual practices (like Ho'oponopono). It is not therapy and does not replace licensed mental health care." },
  { q: "Do I need prior coaching experience?", a: "Not at all. Our programs are designed for anyone — no prior experience with coaching, therapy, or emotional healing work is required." },
  { q: "Can I join if I'm taking a break from treatment?", a: "Yes. Emotional healing doesn't stop when treatment pauses. Many women find that a treatment break is actually the perfect time to rebuild emotional safety and resilience." },
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-widest uppercase mb-4">FAQ</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              Questions You Might{" "}
              <span className="text-primary italic">Be Holding</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We believe in clear, honest answers. If your question isn't here, please reach out — we're happy to help.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-xl border border-border/50 px-6">
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground py-5 hover:no-underline">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-primary/5 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground mb-8">We're here to help. Reach out anytime — no question is too small.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 rounded-xl">
              <Link to="/contact">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-primary px-8 py-6 rounded-xl">
              <Link to="/emotional-mapping-call">Book a Free Call</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
