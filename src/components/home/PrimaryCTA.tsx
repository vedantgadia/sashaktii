import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import LotusWatermark from "@/components/LotusWatermark";
import { fadeInUp, stagger } from "@/lib/animations";

export default function PrimaryCTA() {
  return (
    <section className="relative py-20 md:py-32 bg-primary text-primary-foreground overflow-hidden px-4">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.12] pointer-events-none">
        <LotusWatermark className="w-[700px] h-[700px] [&_*]:!text-primary-foreground" />
      </div>
      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={stagger}>
          <motion.p variants={fadeInUp} className="text-base md:text-lg italic mb-8 opacity-90">
            You don't have to be strong here.
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl lg:text-7xl font-heading mb-10 leading-[1.05] tracking-tight text-balance">
            Heal the Woman First.
            <br />
            <span className="italic opacity-95">The Womb Follows.</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed opacity-90">
            Take the first step toward emotional safety.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col items-center justify-center gap-5">
            <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-12 py-7 rounded-full shadow-2xl">
              <Link to="/emotional-mapping-call">
                Book a Free Call
                <Heart className="ml-2.5 h-5 w-5" fill="currentColor" />
              </Link>
            </Button>
            <Link to="/free-resources" className="text-sm md:text-base text-primary-foreground/85 underline underline-offset-4 hover:text-primary-foreground transition-colors">
              Or get the free toolkit →
            </Link>
          </motion.div>
          <motion.p variants={fadeInUp} className="mt-10 text-sm text-primary-foreground/70 italic">
            No pressure, no commitment. Just a conversation.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
