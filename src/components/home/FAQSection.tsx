import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fadeInUp, stagger } from "@/lib/animations";
import { useFaqs } from "@/hooks/useFaqs";

export default function FAQSection() {
  const { data: faqs } = useFaqs(6);

  return (
    <section className="py-16 md:py-24 bg-background px-4">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12">
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4">
            ✦ We've Got Answers
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance">
            Questions We Hear{" "}
            <span className="italic text-secondary whitespace-nowrap">All the Time.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted-foreground max-w-xl mx-auto text-lg">
            We know this is a big decision. Here's what most women ask before booking.
          </motion.p>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          {faqs && faqs.length > 0 ? (
            <Accordion type="single" collapsible className="grid md:grid-cols-2 gap-4">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="bg-card rounded-2xl border border-border/50 px-6 data-[state=open]:border-secondary/30 data-[state=open]:shadow-md transition-all">
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:no-underline py-5 text-base md:text-lg">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-center text-muted-foreground">Loading...</p>
          )}
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mt-12">
          <p className="text-muted-foreground mb-4 text-sm">
            Can't find your answer?{" "}
            <Link to="/contact" className="text-secondary font-medium hover:underline">Reach out directly →</Link>
          </p>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-5">
            <Link to="/faq">View All FAQs</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
