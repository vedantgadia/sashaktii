import { motion } from "framer-motion";
import { Check } from "lucide-react";
import LotusWatermark from "@/components/LotusWatermark";
import { fadeInUp, stagger } from "@/lib/animations";

export default function RealQuestion() {
  return (
    <section className="relative py-20 md:py-28 bg-muted overflow-hidden px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.05] pointer-events-none">
        <LotusWatermark className="w-[700px] h-[700px]" />
      </div>
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
          <motion.p variants={fadeInUp} className="text-xs font-semibold text-secondary tracking-[0.3em] uppercase mb-6">
            The Real Question
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-heading text-foreground leading-[1.1] tracking-tight mb-12 text-balance">
            Everyone is asking{" "}
            <span className="italic text-muted-foreground/70 line-through decoration-[3px] decoration-muted-foreground/50">
              when
            </span>
            .
            <br />
            Nobody is asking{" "}
            <span className="italic text-secondary font-medium underline decoration-secondary/50 decoration-[6px] underline-offset-[8px]">
              how
            </span>
            .
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-10">
            The day you get a positive test does not erase the trauma of every negative one. The healing is not something you do after. It is something you do <span className="italic text-foreground font-medium">now</span>.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-10">
            {["Body", "Mind", "Relationships"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-foreground font-medium">
                <Check className="w-5 h-5 text-secondary" />
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
          <motion.p variants={fadeInUp} className="text-sm text-muted-foreground italic tracking-wide">
            Here's what we know for certain…
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
