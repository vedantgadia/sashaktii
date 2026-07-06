import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import LotusWatermark from "@/components/LotusWatermark";
import { fadeInUp, stagger } from "@/lib/animations";
import archanaHero from "@/assets/archana-hero.jpg";

export default function Hero() {
  return (
    <section className="relative pt-20 overflow-hidden bg-muted">
      <div className="absolute top-0 right-0 opacity-[0.06] pointer-events-none transform translate-x-1/4 -translate-y-1/4">
        <LotusWatermark className="w-[500px] h-[500px]" />
      </div>

      <div className="absolute top-0 left-0 hidden md:block md:w-[35%] h-full bg-primary">
        <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none transform -translate-x-1/4 translate-y-1/4">
          <LotusWatermark className="w-[400px] h-[400px] text-primary-foreground [&_*]:!text-primary-foreground" />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse md:flex-row items-center min-h-[640px] py-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-1/2 relative flex justify-center md:justify-start md:pl-8 lg:pl-16 mt-10 md:mt-0">
            <div className="relative w-4/5 max-w-md rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={archanaHero}
                alt="Archana Khemka, Emotional Creation Mentor"
                width={800}
                height={1000}
                fetchPriority="high"
                decoding="async"
                className="w-full h-auto object-cover aspect-[4/5]" />
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="w-full md:w-1/2 md:pl-8 lg:pl-12">
            <div className="max-w-xl">
              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-heading text-foreground leading-[1.15] tracking-tight mb-6 text-balance">
                You've been trying so hard to get pregnant.
                <span className="block mt-3 text-foreground/90">
                  Has anyone asked how you're actually{" "}
                  <span className="italic text-secondary whitespace-nowrap">living</span>?
                </span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-md">
                You are not broken. You are exhausted. And you deserve more than another "just relax."
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 mb-5">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-6 rounded-full shadow-lg">
                  <Link to="/emotional-mapping-call">Book a Call</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-foreground/20 text-foreground hover:bg-foreground/5 px-8 py-6 rounded-full">
                  <Link to="/resources">Get the Free Toolkit</Link>
                </Button>
              </motion.div>
              <motion.p variants={fadeInUp} className="text-xs md:text-sm text-muted-foreground/90 tracking-wide">
                NLP Master Practitioner · Trusted by women in 12+ countries · 100% confidential
              </motion.p>
            </div>
          </motion.div>
        </div>

        <div className="hidden md:flex justify-center pb-8">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-muted-foreground/60">
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
