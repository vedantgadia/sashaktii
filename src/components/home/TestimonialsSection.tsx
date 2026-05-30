import { motion } from "framer-motion";
import { Quote, Heart, Sparkles } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";
import { useTestimonials } from "@/hooks/useTestimonials";

export default function TestimonialsSection() {
  const { data: testimonials = [] } = useTestimonials();

  return (
    <section className="py-16 md:py-20 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12">
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-4">
            ✦ Real Stories
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-5xl font-heading text-foreground mb-4 leading-tight tracking-tight text-balance">
            Words from the women who were{" "}
            <span className="italic text-secondary whitespace-nowrap">where you are.</span>
          </motion.h2>
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-sm text-muted-foreground mt-6">
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-secondary" /> 200+ women coached</span>
            <span className="hidden md:inline text-border">•</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-secondary" /> 94% report reduced anxiety</span>
            <span className="hidden md:inline text-border">•</span>
            <span className="flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-secondary" /> Avg. 6-week journey</span>
          </motion.div>
        </motion.div>

        {testimonials.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto mb-12 rounded-3xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 p-8 md:p-12 shadow-md">
            <Quote className="text-secondary/40 w-10 h-10 mb-4" />
            <p className="text-xl md:text-2xl font-heading italic text-foreground leading-relaxed mb-6">
              "{testimonials[0].quote}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-secondary" fill="currentColor" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{testimonials[0].name}</p>
                <p className="text-xs text-muted-foreground">{testimonials[0].context}</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />

        <div className="flex animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] w-max gap-6 px-6 [will-change:transform]">
          {[...testimonials, ...testimonials].map((t, i) => (
            <div
              key={i}
              className="w-[300px] md:w-[380px] flex-shrink-0 bg-background rounded-3xl p-7 border border-secondary/15 hover:border-secondary/30 transition-colors shadow-sm">
              <Quote className="text-secondary/30 w-7 h-7 mb-4" />
              <p className="text-foreground text-sm md:text-base leading-relaxed mb-6 line-clamp-6">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/15 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-secondary" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.context}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
