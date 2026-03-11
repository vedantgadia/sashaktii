import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

const FAQ = () => {
  const { data: faqs = [] } = useQuery({
    queryKey: ["faqs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("faqs").select("*").eq("is_published", true).order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 opacity-[0.04] pointer-events-none transform -translate-x-1/4 translate-y-1/3">
          <LotusWatermark className="w-[400px] h-[400px]" />
        </div>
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
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="bg-card rounded-xl border border-border/50 px-6">
                  <AccordionTrigger className="text-left font-heading font-semibold text-foreground py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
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
