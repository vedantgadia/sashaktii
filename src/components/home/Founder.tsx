import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import LotusWatermark from "@/components/LotusWatermark";
import { fadeInUp, stagger } from "@/lib/animations";
import archanaCasual from "@/assets/archana-casual.jpg";

const badges = ["NLP Master Practitioner", "4+ Year Fertility Journey", "Mother of Twins"];

export default function Founder() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
        <LotusWatermark className="w-[800px] h-[800px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <motion.div variants={fadeInUp} className="w-full md:w-1/2">
            <div className="relative rounded-t-full rounded-b-[3rem] overflow-hidden aspect-[4/5] shadow-2xl border-8 border-card">
              <img
                src={archanaCasual}
                alt="Archana Khemka"
                className="w-full h-full move-down object-cover object-[center_15%]" />
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="w-full md:w-1/2 md:bg-card/60 md:backdrop-blur-md p-0 md:p-10 lg:p-12 md:rounded-[2.5rem] md:shadow-xl md:border md:border-card">
            <span className="text-secondary font-semibold tracking-wider uppercase text-sm">Meet Archana</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading text-foreground mt-2 mb-6 leading-tight tracking-tight text-balance">
              She's been where{" "}
              <span className="italic text-secondary whitespace-nowrap">you are.</span>
            </h2>

            <blockquote className="border-l-4 border-secondary pl-5 py-2 mb-6">
              <p className="text-lg md:text-xl font-heading italic text-foreground leading-snug">
                "I know what it's like to smile at pregnancy announcements while dying inside."
              </p>
            </blockquote>

            <div className="space-y-4 text-muted-foreground leading-relaxed mb-6">
              <p>
                I spent 4 years trying to become a mother. One failed cycle. Another. Then another. I know the silence of the bathroom after a negative test. I know what it costs a marriage.
              </p>
              <p>
                I did not build SaShaktii from a textbook. I built it from the floor I once sat on, wondering if I would ever feel like myself again.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {badges.map((badge) => (
                <span key={badge} className="px-3.5 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-semibold tracking-wide border border-secondary/15">
                  {badge}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild className="bg-foreground hover:bg-foreground/90 text-background px-7 py-3.5 rounded-full">
                <Link to="/about">Read My Full Story</Link>
              </Button>
              <Button asChild variant="outline" className="border-secondary/30 text-secondary hover:bg-secondary/5 px-7 py-3.5 rounded-full">
                <Link to="/emotional-mapping-call">Book a Call with Me</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
