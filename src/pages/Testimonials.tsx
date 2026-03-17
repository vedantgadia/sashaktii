import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { fadeInUp, stagger } from "@/lib/animations";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

const Testimonials = () => {
  const { data: testimonials = [] } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const { data, error } = await supabase.from("testimonials").select("*").eq("is_published", true).order("sort_order");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 opacity-[0.04] pointer-events-none transform translate-x-1/3 -translate-y-1/4">
          <LotusWatermark className="w-[450px] h-[450px]" />
        </div>
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="text-sm font-medium text-secondary tracking-widest uppercase mb-4">Stories of Healing</motion.p>
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
              Voices From the{" "}
              <span className="text-primary italic">Journey</span>
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real emotional transformations. Not pregnancy guarantees, but the healing that makes the journey bearable, meaningful, and whole.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
            {testimonials.map((t) => (
              <motion.div key={t.id} variants={fadeInUp} className="bg-card rounded-2xl border border-border/50 p-8 md:p-10 md:flex gap-8">
                <div className="md:w-1/2 mb-6 md:mb-0">
                  <Quote className="h-6 w-6 text-secondary/40 mb-4" />
                  <p className="text-foreground/80 italic leading-relaxed text-lg mb-4">{t.quote}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-semibold text-foreground">{t.name}</span>
                    <span className="text-sm text-muted-foreground">· {t.context}</span>
                  </div>
                </div>
                <div className="md:w-1/2 md:border-l md:border-border/50 md:pl-8">
                  <div className="mb-4">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Before</p>
                    <p className="text-base text-foreground/60">{t.before_state}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-primary uppercase tracking-wider mb-2">After</p>
                    <p className="text-base text-foreground/80">{t.after_state}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-card px-4">
        <p className="text-center text-xs text-muted-foreground max-w-xl mx-auto">
          Names are abbreviated for privacy. Success at SaShaktii is measured through emotional healing, self-worth, relationship health, and inner peace, not pregnancy outcomes.
        </p>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
