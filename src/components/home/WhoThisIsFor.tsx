import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Flower2, ArrowRight } from "lucide-react";
import { fadeInUp, stagger } from "@/lib/animations";
import { whoCards, type WhoCard } from "./data";

function Card({ card }: { card: WhoCard }) {
  return (
    <Link to="/positive-cycle-plan" className="block h-full">
      <motion.div
        variants={fadeInUp}
        className={`group relative h-full ${card.bg} rounded-3xl p-5 md:p-6 shadow-sm border border-card hover:shadow-lg hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer flex gap-4 items-start`}>
        <div className="absolute top-0 right-0 w-24 h-24 bg-card/40 rounded-full blur-2xl transform translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
        <div
          className={`w-12 h-12 shrink-0 ${card.iconBg} rounded-2xl flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-500 [&_svg]:w-6 [&_svg]:h-6`}>
          {card.icon}
        </div>
        <div className="relative z-10 min-w-0">
          <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-1.5 leading-snug">{card.title}</h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-3">{card.caption}</p>
          <div className="flex items-center text-sm font-medium text-secondary">
            Learn more <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function WhoThisIsFor() {
  return (
    <section className="py-14 lg:py-24 bg-background relative overflow-clip">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -right-[5%] w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl" />
        <div className="absolute top-[40%] -left-[10%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="w-full lg:w-1/3 lg:sticky lg:top-32">
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 shadow-sm mb-6">
              <Flower2 className="w-4 h-4 text-secondary" />
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Your Journey
              </span>
            </motion.div>
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-heading text-foreground mb-4 md:mb-6 leading-[1.1] tracking-tight text-balance">
              Is This <span className="italic text-secondary whitespace-nowrap">You?</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 md:mb-8">
              Honoring every path to motherhood. A safe, nurturing space tailored to the specific emotional challenges of your unique experience.
            </motion.p>
            <motion.div variants={fadeInUp} className="rounded-2xl border border-secondary/20 bg-secondary/5 p-5">
              <p className="text-sm text-foreground mb-3 font-medium">Not sure if this is right for you?</p>
              <Link to="/compatibility-check" className="inline-flex items-center gap-1.5 text-secondary font-semibold text-sm hover:gap-2 transition-all">
                Take our 2-minute compatibility check <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="w-full lg:w-2/3">
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
              {whoCards.map((card) => (
                <Card key={card.title} card={card} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
